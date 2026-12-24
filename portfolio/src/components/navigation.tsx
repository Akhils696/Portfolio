"use client";
import { useState, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";
export function Navigation() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <nav
      aria-label="Main"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        className="menu"
        aria-controls="links"
        aria-label="Navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>
      <div id="links" className={open ? "open" : ""}>
        {["Home", "Projects", "Demos", "About", "Experience", "Research"].map(
          (label) => (
            <a
              key={label}
              href={"#" + label.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ),
        )}
      </div>
    </nav>
  );
}
