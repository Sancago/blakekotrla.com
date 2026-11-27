// YouTube's Atom feed lists recent uploads. RSS2JSON makes it readable from a static site.
const channelFeed = "https://www.youtube.com/feeds/videos.xml?channel_id=UCCT4yCG6ghxlrC4NhkIngaw";
const feedUrl = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(channelFeed);
const list = document.querySelector(".content-list");
const bundledCards = new Map([...list.children].map(row => [row.querySelector("a").href, row]));
const cards = new Map(bundledCards);
const sortOrder = document.querySelector("#archive-order");
const count = document.querySelector("[data-content-count]");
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
  const published = Date.parse((item.pubDate || "").replace(" ", "T") + "Z");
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
  row.querySelector(".content-title").textContent = item.title;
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
  for (const item of updates) cards.set(item.url, contentCard(item));
  renderContent();
}

function renderContent() {
  const focusedUrl = list.contains(document.activeElement) ? document.activeElement.closest("a")?.href : null;
  const direction = sortOrder?.value === "oldest" ? 1 : -1;
  const published = row => Date.parse(row.querySelector("time").dateTime);
  const ordered = [...cards.values()].sort((a, b) => direction * (published(a) - published(b)));
  list.replaceChildren(...ordered.slice(0, Number(list.dataset.limit) || ordered.length));
  if (count) count.textContent = `${cards.size} ${cards.size === 1 ? "video" : "videos"}`;
  if (focusedUrl) {
    const row = cards.get(focusedUrl);
    const link = row?.isConnected ? row.querySelector("a") : list.querySelector("a");
    link?.focus({ preventScroll: true });
  }
}

if (sortOrder) {
  sortOrder.hidden = false;
  sortOrder.addEventListener("change", renderContent);
  if (sortOrder.value === "oldest") renderContent();
}

// Keep the shipped cards on screen when the feed cannot be reached.
refreshContent().catch(() => {});
