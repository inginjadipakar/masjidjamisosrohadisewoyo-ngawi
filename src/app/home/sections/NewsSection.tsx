import { NEWS, formatTanggal } from "../../../data/berita";

export function NewsSection() {
  return (
    <section id="berita-section" aria-labelledby="berita-judul" className="calm-news">
      <div className="calm-section">
        <h2 id="berita-judul" data-reveal="lines" className="calm-h2">
          Berita & aktivitas
        </h2>
        <ol className="calm-news-list">
          {NEWS.map((item) => (
            <li key={item.id}>
              <article className="calm-news-item">
                <h3 className="calm-news-title">{item.title}</h3>
                <p className="calm-news-meta">
                  <time dateTime={item.date}>{formatTanggal(item.date)}</time>
                  <span aria-hidden> · </span>
                  {item.pillar}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
