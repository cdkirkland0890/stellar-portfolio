"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Me", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const sliderIndex = hoveredIndex ?? activeIndex;

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 80);

      const marker = Math.min(280, window.innerHeight * 0.35);
      let nextActiveIndex = 0;
      navLinks.forEach((link, index) => {
        const section = document.querySelector<HTMLElement>(link.href);
        if (section && section.getBoundingClientRect().top <= marker) {
          nextActiveIndex = index;
        }
      });
      setActiveIndex((current) =>
        current === nextActiveIndex ? current : nextActiveIndex,
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <nav
      aria-label="Main navigation"
      className={`floating-navbar ${
        isVisible ? "navbar-visible" : "navbar-hidden"
      }`}
      inert={!isVisible}
      onMouseLeave={() => setHoveredIndex(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHoveredIndex(null);
        }
      }}
    >
      <div className="navbar-container">
        <div
          className="nav-slider"
          aria-hidden="true"
          style={{ transform: `translateX(${sliderIndex * 100}%)` }}
        />
        {navLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={activeIndex === index ? "location" : undefined}
            className={`nav-link ${
              sliderIndex === index ? "nav-link-active" : ""
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            onClick={() => {
              setHoveredIndex(null);
              setActiveIndex(index);
            }}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
