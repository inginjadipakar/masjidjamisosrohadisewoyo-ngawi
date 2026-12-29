import { foto } from "../../../lib/foto";
import { useRef } from "react";
import { Latar } from "../Latar";
import { useNewsPreview } from "../newsPreview";
import { NEWS, formatTanggal } from "../../../data/berita";

export function NewsSection() {
  const list = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  useNewsPreview(list, preview);
  return (
    <section id="berita-section" aria-labelledby="berita-judul" className="calm-news">
      <Latar nama="awan" />
      <div className="calm-section">
        <h2 id="berita-judul" data-reveal="lines" className="calm-h2">
          Berita & aktivitas
        </h2>
        <div className="calm-news-body">
          <ol ref={list} data-reveal="rows" className="calm-news-list">
            {NEWS.map((item) => (
              <li key={item.id}>
                <article className="calm-news-item">
                  <h3 className="calm-news-title">{item.title}</h3>
                  <p className="calm-news-meta">
                    <time dateTime={item.date}>{formatTanggal(item.date)}</time>
                    <span aria-hidden className="calm-news-dot"> · </span>
                    <span>{item.pillar}</span>
                  </p>
                </article>
              </li>
            ))}
          </ol>
          <div ref={preview} aria-hidden className="calm-media calm-news-preview">
            {NEWS.map((item) => (
              <img key={item.id} {...foto(item.image, [288, 216])} alt="" loading="lazy" className="calm-photo" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
