import { motion } from "framer-motion";
import { Pill } from "./Pill";
import { Button } from "./Button";

interface SectionHeadProps {
  pill: string;
  titlePrimary: string;
  titleMuted: string;
  subtitle: string;
  actionLabel?: string;
  actionTo?: string;
}

export function SectionHead({
  pill,
  titlePrimary,
  titleMuted,
  subtitle,
  actionLabel,
  actionTo,
}: SectionHeadProps) {
  return (
    <motion.div
      className="head-row"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", duration: 1.2, bounce: 0 }}
    >
      <div className="head-row__left">
        <Pill label={pill} />
        <h2 className="t-h2">
          <span>{titlePrimary}</span>
          <span className="t-muted">{titleMuted}</span>
        </h2>
      </div>
      <div className="head-row__right">
        <p className="t-body-m" style={{ margin: 0 }}>
          {subtitle}
        </p>
        {actionLabel && actionTo && (
          <Button label={actionLabel} to={actionTo} variant="secondary" size="sm" />
        )}
      </div>
    </motion.div>
  );
}
