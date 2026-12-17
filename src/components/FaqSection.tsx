import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "../data/portfolio";
import { SectionHead } from "./SectionHead";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="lento-section lento-section--white" id="faq">
      <div className="lento-container">
        <SectionHead
          pill="FAQ"
          titlePrimary="Questions,"
          titleMuted=" answered."
          subtitle="Quick answers on my tech stack, architecture approach, and background."
          actionLabel="Get in touch"
          actionTo="/contact"
        />

        <div className="faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className="faq-item" key={item.question}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="faq-item__question">{item.question}</span>
                  <Plus
                    size={18}
                    className={`faq-item__icon ${isOpen ? "faq-item__icon--open" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-item__answer-wrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="faq-item__answer">{item.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
