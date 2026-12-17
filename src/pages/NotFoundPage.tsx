import { Button } from "../components/Button";

export function NotFoundPage() {
  return (
    <section className="hero" style={{ minHeight: "75svh" }}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__wordmark-wrap" style={{ marginBottom: 0 }}>
        <h1 className="hero__wordmark">404</h1>
      </div>
      <div className="hero__bottom">
        <p className="hero__tagline">This page does not exist.</p>
        <Button label="Back to home" to="/" variant="secondary" size="md" />
      </div>
    </section>
  );
}
