type ApiRequest = { method?: string; headers?: Record<string, string | string[] | undefined> };
type ApiResponse = { status: (code: number) => ApiResponse; setHeader: (name: string, value: string) => void; json: (body: unknown) => void };
type NewsItem = { title: string; url: string; source: string; publishedAt: string; description: string };

const SOURCES = [
  { name: "Inforpress", url: "https://inforpress.cv/pt" },
  { name: "Expresso das Ilhas", url: "https://expressodasilhas.cv/" },
  { name: "A Nação", url: "https://www.anacao.cv/" },
  { name: "Mindel Insite", url: "https://mindelinsite.cv/" },
];

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .trim();
}
function cleanText(value: string) {
  let decoded = value;
  // RSS descriptions can contain HTML entities encoded more than once.
  for (let pass = 0; pass < 3; pass++) decoded = decodeXml(decoded);
  return decoded
    .replace(/<script[\\s\\S]*?<\\/script>/gi, " ")
    .replace(/<style[\\s\\S]*?<\\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/\\s+/g, " ")
    .trim();
}
function tag(block: string, name: string) {
  const match = block.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match ? decodeXml(match[1].replace(/<[^>]+>/g, "")) : "";
}
function sourceTag(block: string) {
  const match = block.match(/<source\b[^>]*>([\s\S]*?)<\/source>/i);
  return match ? cleanText(match[1]) : "Fonte noticiosa";
}
function parseFeed(xml: string): NewsItem[] {
  return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(match => {
    const block = match[1];
    const descriptionMatch = block.match(/<description(?:\s[^>]*)?>([\s\S]*?)<\/description>/i);
    return {
      title: tag(block, "title"),
      url: tag(block, "link").replace(/&amp;/g, "&").trim(),
      source: sourceTag(block),
      publishedAt: tag(block, "pubDate"),
      description: (() => {
        if (!descriptionMatch) return "";
        const text = cleanText(descriptionMatch[1]).slice(0, 1200);
        // Google News RSS often puts only a linked headline and publisher in description,
        // not a real article summary. Do not present that as editorial content.
        const normalizedText = text.toLocaleLowerCase("pt");
        const normalizedTitle = tag(block, "title").toLocaleLowerCase("pt");
        return normalizedText.startsWith(normalizedTitle) ? "" : text;
      })(),
    };
  }).filter(item => item.title && item.url && /^https?:\/\//i.test(item.url))
    .filter(item => !Number.isNaN(Date.parse(item.publishedAt)));
}
const ARTICLE_HOSTS = ["inforpress.cv", "expressodasilhas.cv", "www.anacao.cv", "anacao.cv", "mindelinsite.cv", "www.mindelinsite.cv"];

function firstParagraph(html: string) {
  const withoutNoise = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ");
  const paragraphs = [...withoutNoise.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
  for (const match of paragraphs) {
    const paragraph = cleanText(match[1]);
    if (paragraph.length >= 80) return paragraph.slice(0, 650).trim();
  }
  return "";
}

async function addOpeningParagraph(item: NewsItem): Promise<NewsItem> {
  if (item.description) return { ...item, description: item.description.slice(0, 650) };
  try {
    const response = await fetch(item.url, {
      headers: { Accept: "text/html", "User-Agent": "Mozilla/5.0 (compatible; CaboVerdeConecta/2.1)" },
      redirect: "follow",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) return item;
    const finalHost = new URL(response.url).hostname.toLowerCase();
    if (!ARTICLE_HOSTS.includes(finalHost)) return item;
    const paragraph = firstParagraph(await response.text());
    return paragraph ? { ...item, description: paragraph } : item;
  } catch {
    return item;
  }
}

async function fetchFeed(query: string): Promise<NewsItem[]> {
  const url = "https://news.google.com/rss/search?q=" + encodeURIComponent(query) + "&hl=pt-PT&gl=CV&ceid=CV:pt-PT";
  const response = await fetch(url, {
    headers: { Accept: "application/rss+xml, application/xml, text/xml", "User-Agent": "CaboVerdeConecta/2.1 (+https://www.caboverdeconecta.com)" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return parseFeed(await response.text());
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=900");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const queries = [
    '"Cabo Verde" when:2d',
    "site:inforpress.cv Cabo Verde when:3d",
    "site:expressodasilhas.cv Cabo Verde when:3d",
    "site:anacao.cv Cabo Verde when:3d",
    "site:mindelinsite.cv Cabo Verde when:3d",
  ];

  try {
    let items: NewsItem[] = [];
    const failures: string[] = [];
    try {
      items = await fetchFeed(queries[0]);
    } catch (error) {
      failures.push("Pesquisa geral: " + (error instanceof Error ? error.message : "falha"));
    }

    if (items.length === 0) {
      const fallbackResults = await Promise.allSettled(queries.slice(1).map(fetchFeed));
      fallbackResults.forEach((result, index) => {
        if (result.status === "fulfilled") items.push(...result.value);
        else failures.push(SOURCES[index].name + ": " + (result.reason instanceof Error ? result.reason.message : "falha"));
      });
    }

    const unique = new Map<string, NewsItem>();
    for (const item of items) {
      const key = item.url.split("?")[0] || item.title.toLowerCase();
      if (!unique.has(key) || (!unique.get(key)?.description && item.description)) unique.set(key, item);
    }
    const latest = [...unique.values()]
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      .slice(0, 24);
    // Use only the opening paragraph from approved Cabo Verde publishers when RSS has no excerpt.
    const enriched = await Promise.all(latest.slice(0, 18).map(addOpeningParagraph));
    enriched.forEach((item, index) => { latest[index] = item; });

    if (latest.length === 0) {
      return res.status(502).json({
        items: [], count: 0, fetchedAt: new Date().toISOString(),
        error: failures.length ? "As pesquisas de notícias estão temporariamente indisponíveis." : "Não foram encontradas manchetes recentes.",
        diagnostics: failures, sources: SOURCES,
      });
    }

    return res.status(200).json({
      items: latest, count: latest.length, fetchedAt: new Date().toISOString(),
      source: "Google News RSS — pesquisa de notícias recentes sobre Cabo Verde",
      sourceUrl: "https://news.google.com/",
      sources: SOURCES,
      updateNote: "É apresentado apenas um parágrafo inicial, quando disponibilizado pela publicação. A reportagem integral permanece no site oficial da fonte.",
    });
  } catch {
    return res.status(502).json({
      items: [], count: 0, fetchedAt: new Date().toISOString(),
      error: "Não foi possível atualizar as notícias neste momento.", sources: SOURCES,
    });
  }
}