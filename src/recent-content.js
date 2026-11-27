// YouTube's Atom feed lists recent uploads. RSS2JSON makes it readable from a static site.
const channelFeed = "https://www.youtube.com/feeds/videos.xml?channel_id=UCCT4yCG6ghxlrC4NhkIngaw";
const feedUrl = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(channelFeed);
const list = document.querySelector(".content-list");
const bundledCards = new Map([...list.children].map(row => [row.querySelector("a").href, row]));
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

function plainText(html = "") {
  const template = document.createElement("template");
  template.innerHTML = html;
  return template.content.textContent.trim();
}

function videoFromFeed(item) {
  const id = /^yt:video:([\w-]{11})$/.exec(item.guid)?.[1];
  const published = Date.parse(item.pubDate.replace(" ", "T") + "Z");
  const title = plainText(item.title);
  if (!id || !title || !Number.isFinite(published)) return null;

  const description = plainText(item.description).replace(/\s+/g, " ");
  const excerpt = description.length > 200
    ? description.slice(0, 200).replace(/\s+\S*$/, "") + "…"
    : description;
  return {
    title, published, description: excerpt, source: "New Arc Ventures",
    url: "https://www.youtube.com/watch?v=" + id,
    thumbnail: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
  };
}

function contentCard(item) {
  const existing = bundledCards.get(item.url);
  const row = (existing || list.firstElementChild).cloneNode(true);
  row.querySelector("a").href = item.url;
  row.querySelector("h3").textContent = item.title;
  row.querySelector(".content-meta span").textContent = item.source;
  const time = row.querySelector("time");
  time.dateTime = new Date(item.published).toISOString();
  time.textContent = dateFormat.format(item.published);
  // Bundled items have local artwork and hand-edited excerpts.
  if (!existing) {
    row.querySelector("img").src = item.thumbnail;
    row.querySelector("p").textContent = item.description;
  }
  return row;
}

async function refreshContent() {
  const response = await fetch(feedUrl, { credentials: "omit" });
  if (!response.ok) return;
  const feed = await response.json();
  if (feed.status !== "ok" || feed.feed?.url !== channelFeed) return;
  const updates = feed.items.map(videoFromFeed).filter(Boolean);
  if (!updates.length) return;
  const cards = new Map(bundledCards);
  for (const item of updates) cards.set(item.url, contentCard(item));
  const published = row => Date.parse(row.querySelector("time").dateTime);
  const ordered = [...cards.values()].sort((a, b) => published(b) - published(a));
  list.replaceChildren(...ordered.slice(0, Number(list.dataset.limit) || ordered.length));
}

// Keep the shipped cards on screen when the feed cannot be reached.
refreshContent().catch(() => {});
