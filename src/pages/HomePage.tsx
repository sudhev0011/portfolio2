import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { FileText, Sparkles } from "lucide-react";
import { profile, projects, stackLayers, type StackLayer } from "../data/portfolio";
import { Button } from "../components/Button";
import { SectionHead } from "../components/SectionHead";
import { ProjectCard } from "../components/ProjectCard";
import { StackIcon } from "../components/StackIcons";
import { FaqSection } from "../components/FaqSection";

function useAutoFitFontSize(containerRef: React.RefObject<HTMLDivElement | null>, text: string) {
  const [fontSize, setFontSize] = useState(220);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const update = () => {
      const targetWidth = el.clientWidth;
      if (!targetWidth) return;

      if (!ctx) {
        setFontSize(Math.round(targetWidth * 0.34));
        return;
      }

      const refSize = 100;
      ctx.font = `500 ${refSize}px "General Sans", -apple-system, sans-serif`;
      const metrics = ctx.measureText(text);
      const letterSpacingAdjustment = -0.06 * refSize * Math.max(text.length - 1, 0);
      const measuredWidth = Math.max(metrics.width + letterSpacingAdjustment, 1);
      const fitted = Math.round((targetWidth / measuredWidth) * refSize);
      setFontSize(fitted);
    };

    update();
    if (document.fonts?.ready) {
      document.fonts.ready.then(update);
    }
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef, text]);

  return fontSize;
}

function StickyStackCard({ layer, index, total }: { layer: StackLayer; index: number; total: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const targetScale = index === total - 1 ? 1 : index === 0 ? 0.92 : 0.95;
  const targetOpacity = index === total - 1 ? 1 : index === 0 ? 0.6 : 0.8;

  const rawScale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const rawOpacity = useTransform(scrollYProgress, [0, 1], [1, targetOpacity]);
  const scale = useSpring(rawScale, { stiffness: 300, damping: 45, mass: 1 });
  const opacity = useSpring(rawOpacity, { stiffness: 300, damping: 45, mass: 1 });

  return (
    <motion.div ref={cardRef} className="stack-card-wrapper" style={{ scale, opacity }}>
      <article className="stack-card">
        <div className="stack-card__content">
          <div className="stack-card__top">
            <span className="stack-card__badge t-label-upper">{layer.tag}</span>
            <p className="stack-card__desc">{layer.description}</p>
          </div>
          <div className="stack-card__footer">
            <span className="stack-card__footer-label">{layer.footerLabel}</span>
            <span className="stack-card__footer-value">{layer.footerValue}</span>
          </div>
        </div>

        <div className="stack-panel">
          <span className="t-label-upper stack-panel__label">{layer.panelLabel}</span>
          <div className="stack-panel__grid">
            {layer.tiles.map((tile) => (
              <div key={tile.name} className="stack-tile">
                <StackIcon name={tile.icon} size={22} />
                <div className="stack-tile__title">{tile.name}</div>
                <div className="stack-tile__sub">{tile.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const heroRef = useRef<HTMLElement>(null);
  const nameWrapRef = useRef<HTMLDivElement>(null);
  const worksRef = useRef<HTMLElement>(null);
  const fittedSize = useAutoFitFontSize(nameWrapRef, profile.shortName);

  // Exact Framer eu() + ql() scroll range calculation from compiled bundle
  const [scrollRange, setScrollRange] = useState({ start: 0, end: 900, heroHeight: 800 });

  useEffect(() => {
    const measure = () => {
      const heroEl = heroRef.current;
      const worksEl = worksRef.current;
      if (!heroEl || !worksEl) return;
      const vh = window.innerHeight || 800;
      const heroHeight = heroEl.offsetHeight || vh;
      const worksTop = worksEl.getBoundingClientRect().top + window.scrollY;
      const worksHeight = worksEl.offsetHeight || 850;
      const start = Math.max(worksTop - vh, 0);
      const end = Math.max(start + worksHeight, start + 1);
      setScrollRange({ start, end, heroHeight });
    };

    measure();
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    if (heroRef.current) ro.observe(heroRef.current);
    if (worksRef.current) ro.observe(worksRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  // Exact Framer Lento Hero runtime (from compiled Framer bundle):
  // 1) parallaxEffect { speed: 70 }: ql(scrollY) = -scrollY * (70/100 - 1) = +0.3 * scrollY
  // 2) styleTransformEffect onScrollTarget (#works, viewportThreshold: 1):
  //    interpolates over [start, end] = [worksTop - vh, worksTop - vh + worksHeight]
  //    { opacity: 1, scale: 1, rotateX: 0 } -> { opacity: 0.4, scale: 1.2, rotateX: -90 }
  //    smoothed with Framer spring { stiffness: 249, damping: 78, mass: 1 }
  const { scrollY } = useScroll();

  const parallaxY = useTransform(scrollY, [0, scrollRange.heroHeight], [0, scrollRange.heroHeight * 0.3]);

  const rawOpacity = useTransform(scrollY, [scrollRange.start, scrollRange.end], [1, 0.4]);
  const rawScale = useTransform(scrollY, [scrollRange.start, scrollRange.end], [1, 1.2]);
  const rawRotateX = useTransform(scrollY, [scrollRange.start, scrollRange.end], [0, -90]);

  const framerSpring = { stiffness: 249, damping: 78, mass: 1, restDelta: 0.001 };
  const scrollOpacity = useSpring(rawOpacity, framerSpring);
  const scrollScale = useSpring(rawScale, framerSpring);
  const scrollRotateX = useSpring(rawRotateX, framerSpring);

  return (
    <>
      {/* Hero */}
      <header ref={heroRef} className="hero">
        <div className="hero__gradient">
          <div className="hero__side-tint" aria-hidden="true" />
          <div className="hero__space-above" aria-hidden="true" />

          <div ref={nameWrapRef} className="hero__name-wrap">
            <motion.div className="hero__wordmark-scroll" style={{ y: parallaxY }}>
              <motion.div
                className="hero__wordmark-scroll"
                style={{
                  opacity: scrollOpacity,
                  scale: scrollScale,
                  rotateX: scrollRotateX,
                  transformPerspective: 1200,
                }}
              >
                <motion.h1
                  className="hero__wordmark"
                  style={{ fontSize: `${fittedSize}px` }}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", duration: 1.2, bounce: 0 }}
                >
                  {profile.shortName}
                </motion.h1>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="hero__container">
          <div className="hero__name-space" aria-hidden="true" />

          <motion.div
            className="hero__tagline-group"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 1.2, bounce: 0, delay: 0.2 }}
          >
            <h3 className="hero__tagline">{profile.tagline}</h3>
            <div className="hero__actions">
              <Button label="Get in touch" to="/contact" variant="secondary" size="hero" />
              <Button
                label="See my work"
                to="/work"
                variant="soft"
                size="hero"
                showArrow={false}
                icon={<Sparkles size={14} strokeWidth={2} aria-hidden="true" />}
              />
              <Button
                label="Resume"
                to="/resume"
                variant="soft"
                size="hero"
                showArrow={false}
                icon={<FileText size={14} strokeWidth={2} aria-hidden="true" />}
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Selected Work */}
      <section ref={worksRef} className="lento-section lento-section--white" id="works">
        <div className="lento-container">
          <SectionHead
            pill="Selected work"
            titlePrimary="Recent projects"
            titleMuted=" & architecture."
            subtitle="Full-stack MERN applications built from scratch with clean architecture, authentication, payments, and AWS deployment."
            actionLabel="See all work"
            actionTo="/work"
          />

          <motion.div
            className="work-grid"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", duration: 1.2, bounce: 0, delay: 0.1 }}
          >
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Core Stack & Tools */}
      <section className="lento-section lento-section--zinc" id="services">
        <div className="lento-container">
          <SectionHead
            pill="Skills & stack"
            titlePrimary="Core stack"
            titleMuted=" & tools."
            subtitle="From MongoDB and PostgreSQL schemas to Clean Architecture APIs, real-time messaging, and React interfaces."
          />

          <div className="stack-list">
            {stackLayers.map((layer, index) => (
              <StickyStackCard
                key={layer.id}
                layer={layer}
                index={index}
                total={stackLayers.length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />
    </>
  );
}
