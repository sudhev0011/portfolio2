import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "../data/portfolio";
import { Button } from "./Button";

const navItems = [
  { label: "Work", to: "/work" },
  { label: "Skills", to: "/#services" },
  { label: "About", to: "/about" },
  { label: "Resume", to: "/resume" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="navbar-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <Link to="/" className="navbar__logo" onClick={() => setOpen(false)}>
          {profile.shortName}
        </Link>

        <div className="navbar__links">
          {navItems.map((item) => {
            const active =
              item.to === location.pathname ||
              (item.to === "/#services" && location.pathname === "/" && location.hash === "#services");
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`navbar__link ${active ? "navbar__link--active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <Button
          label="Get in touch"
          to="/contact"
          variant="secondary"
          size="sm"
          className="navbar__cta"
        />

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar-drawer"
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="navbar-drawer__link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button
              label="Get in touch"
              to="/contact"
              variant="secondary"
              size="md"
              onClick={() => setOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
