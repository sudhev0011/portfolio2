import { Navigate, useParams } from "react-router-dom";
import { legalPages } from "../data/portfolio";

export function LegalPage() {
  const { slug } = useParams();
  const page = slug ? legalPages[slug] : undefined;

  if (!page) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="lento-section lento-section--white subpage-top">
      <div className="lento-container" style={{ maxWidth: "760px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
          <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
            Updated {page.updated}
          </span>
          <h1 className="t-h1">{page.title}</h1>
          <p className="t-body-m" style={{ margin: 0 }}>
            {page.summary}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="t-h3" style={{ marginBottom: "8px" }}>
                {section.heading}
              </h2>
              <p className="t-body-m" style={{ margin: 0 }}>
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
