"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, pages } from "@/lib/nav";
import Logo from "./Logo";

function Dropdown({ open, children, wide = false }: { open: boolean; children: React.ReactNode; wide?: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
          className={`absolute top-full z-50 pt-3 ${wide ? "-left-48" : "left-1/2 -translate-x-1/2"}`}
        >
          <div className="rounded-lg bg-white p-4 shadow-[0_10px_40px_rgba(31,59,77,0.12)]">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  return (
    <header className="relative z-40">
      {/* декоративный светлый круг слева сверху */}
      <div className="pointer-events-none breathe absolute -left-24 -top-24 h-72 w-72 rounded-full bg-mint-soft" />
      <div className="relative mx-auto flex max-w-[1240px] items-center justify-between px-6 py-6 lg:px-10">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const isOpen = open === item.label;
            const hasMenu = !!item.children || item.label === "Все страницы";
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpen(item.label)}
                onMouseLeave={() => setOpen(null)}
              >
                {item.href ? (
                  <Link href={item.href} className="link-line text-base text-ink transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                ) : (
                  <button className={`link-line text-base text-ink transition-colors hover:text-primary ${isOpen ? "is-active" : ""}`}>
                    {item.label}
                  </button>
                )}

                {hasMenu && item.children && (
                  <Dropdown open={isOpen}>
                    <ul className="flex min-w-[150px] flex-col gap-2">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block whitespace-nowrap text-base text-ink hover:text-primary">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Dropdown>
                )}

                {item.label === "Все страницы" && (
                  <Dropdown open={isOpen} wide>
                    <ul className="grid w-[600px] grid-flow-col grid-cols-4 grid-rows-6 gap-x-8 gap-y-2">
                      {pages.filter((x) => x.href !== "/cart").map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className={`block whitespace-nowrap text-base hover:text-primary ${c.href === "/" ? "text-primary" : "text-ink"}`}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Dropdown>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-6">
          <Link href="/cart" className="relative text-primary" aria-label="Корзина">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 18a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4zM5.2 4l.6 3H21l-2 8H7.3L4.4 2H1v2h2.6z" />
            </svg>
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[9px] text-white">0</span>
          </Link>
          <Link
            href="/contact"
            className="hidden rounded-full bg-primary px-8 py-2.5 text-lg font-medium text-white transition-colors hover:bg-primary-dark sm:inline-flex"
          >
            Связаться
          </Link>
          <button className="lg:hidden" aria-label="Меню" onClick={() => setMobile((v) => !v)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* мобильное меню */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="relative overflow-hidden bg-white px-6 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 pb-6">
              {pages.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} onClick={() => setMobile(false)} className="text-base text-ink">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
