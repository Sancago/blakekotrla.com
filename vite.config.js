import { defineConfig } from "vite";
import videos from "./src/new-arc-videos.json";
import { contactEmail } from "./src/content.js";

const dateFormat = new Intl.DateTimeFormat("en-US", {month: "short", day: "numeric", year: "numeric", timeZone: "UTC"});

function escapeText(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function videoCard(video, heading) {
  return `<li>
    <a class="content-card" href="https://www.youtube.com/watch?v=${video.id}">
      <div class="content-thumbnail">
        <img src="/images/video-${video.id}.webp" width="840" height="472" loading="lazy" alt="" />
        <span class="play-mark" aria-hidden="true"><span class="play-label">Watch ↗</span></span>
      </div>
      <div class="content-meta"><span>New Arc Ventures</span><time datetime="${video.published}">${dateFormat.format(new Date(video.published))}</time></div>
      <${heading} class="content-title">${escapeText(video.title)}</${heading}>
      <p>${escapeText(video.description)}</p>
    </a>
  </li>`;
}

export default defineConfig({
  build: { rollupOptions: { input: ["index.html", "archive/index.html"] } },
  plugins: [{
    name: "static-content-cards",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const ordered = [...videos].sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
        return html
          .replace("{{contactEmail}}", contactEmail)
          .replace("<!-- archive-count -->", `${ordered.length} ${ordered.length === 1 ? "video" : "videos"}`)
          .replace(/(<ul class="content-list"(?: data-limit="(\d+)")?>)<!-- content cards (h[23]) -->/,
            (_, opening, limit, heading) => opening + ordered.slice(0, limit ? Number(limit) : ordered.length)
              .map(video => videoCard(video, heading)).join("\n"));
      },
    },
  }],
});
