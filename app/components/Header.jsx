"use client";

import { useEffect, useRef, useState } from "react";

const sections = ["Services", "Work", "Process", "About", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menu = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    for (const section of sections) {
      const element = document.getElementById(section.toLowerCase());
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header>
      <div className="wrap nav">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="monogram">JP</span>
          <span>
            Jeet Padia<small>Independent developer</small>
          </span>
        </a>
        <nav
          className={open ? "navlinks open" : "navlinks"}
          id="navlinks"
          aria-label="Main navigation"
        >
          {sections.map((section) => {
            const id = section.toLowerCase();
            return (
              <a
                key={id}
                href={"#" + id}
                className={id === "contact" ? "mobile-contact" : undefined}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {section}
              </a>
            );
          })}
        </nav>
        <a className="button primary" href="#contact">
          Let’s talk
        </a>
        <button
          type="button"
          className="menu"
          ref={menu}
          aria-controls="navlinks"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
