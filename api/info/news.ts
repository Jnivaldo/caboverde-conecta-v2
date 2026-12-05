type ApiRequest = { method?: string; headers?: Record<string, string | string[] | undefined> };
type ApiResponse = { status: (code: number) => ApiResponse; setHeader: (name: string, value: string) => void; json: (body: unknown) => void };

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .trim();
}
function tag(block: string, name: string) {
  const match = block.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match ? decodeXml(match[1].replace(/<[^>]+>/g, "")) : "";
}
function sourceTag(block: string) {
  const match = block.match(/<source\b[^>]*>([\s\S]*?)<\/source>/i);
  return match ? decodeXml(match[1].replace(/<[^>]+>/g, "")) : "Fonte noticiosa";
}
function cleanLink(value: string) {
  return value.replace(/&amp;/g, "&").trim();
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=900");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }
  const query = "(site:inforpress.cv OR site:expressodasilhas.cv OR site:anacao.cv OR site:mindelinsite.cv) Cabo Verde when:2d";
  const url = "https://news.google.com/rss/search?q=" + encodeURIComponent(query) + "&hl=pt-PT&gl=CV&ceid=CV:pt-PT";
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml", "User-Agent": "CaboVerdeConecta/2.0 (+https://www.caboverdeconecta.com)" },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error("Agregador de notícias respondeu HTTP " + response.status);
    const xml = await response.text();
    const items = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(match => {
      const block = match[1];
      const title = tag(block, "title");
      const link = cleanLink(tag(block, "link"));
      const publishedAt = tag(block, "pubDate");
      const source = sourceTag(block);
      return { title, url: link, source, publishedAt };
    }).filter(item => item.title && item.url && /^https?:\/\//i.test(item.url))
      .filter(item => !Number.isNaN(Date.parse(item.publishedAt)))
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      .slice(0, 24);
    return res.status(200).json({
      items,
      count: items.length,
      fetchedAt: new Date().toISOString(),
      source: "Google News RSS — pesquisa de publicações em órgãos de comunicação cabo-verdianos",
      sourceUrl: "https://news.google.com/",
      updateNote: "Manchetes e datas são recolhidas do feed RSS. O artigo completo permanece no site da publicação original.",
    });
  } catch (error) {
    return res.status(502).json({
      items: [],
      count: 0,
      fetchedAt: new Date().toISOString(),
      error: error instanceof Error ? error.message : "Não foi possível atualizar as notícias.",
      sources: [
        { name: "Inforpress", url: "https://inforpress.cv/pt" },
        { name: "Expresso das Ilhas", url: "https://expressodasilhas.cv/" },
        { name: "A Nação", url: "https://www.anacao.cv/" },
        { name: "Mindel Insite", url: "https://mindelinsite.cv/" },
      ],
    });
  }
}
