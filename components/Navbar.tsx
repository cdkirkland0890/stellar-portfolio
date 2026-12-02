"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const homeNavLinks = [
  { name: "Home", href: "#home", target: "#home" },
  { name: "About Me", href: "/about", target: null },
  { name: "Contact", href: "#contact", target: "#contact" },
];

const aboutNavLinks = [
  { name: "Home", href: "/#home", target: null },
  { name: "About Me", href: "#about", target: "#about" },
  { name: "Contact", href: "/#contact", target: null },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(pathname === "/about" ? 1 : 0);

  const sliderIndex = hoveredIndex ?? activeIndex;
  const navLinks = pathname === "/about" ? aboutNavLinks : homeNavLinks;

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 80);

      if (pathname === "/about") {
        setActiveIndex(1);
        return;
      }

      const marker = Math.min(280, window.innerHeight * 0.35);
      let nextActiveIndex = 0;
      navLinks.forEach((link, index) => {
        if (!link.target) return;
        const section = document.querySelector<HTMLElement>(link.target);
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
  }, [navLinks, pathname]);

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
