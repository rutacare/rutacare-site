"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/lib/nav";
import Logo from "./Logo";

function Dropdown({ open, children, shift = 0 }: { open: boolean; children: React.ReactNode; shift?: number }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
          className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
          style={{ marginLeft: shift }}
        >
          <div className="rounded-lg bg-mint p-4 shadow-[0_10px_40px_rgba(169,196,108,0.35)]">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Ссылка на блок («/#…»): если блок есть на открытой странице, прокручиваем к нему сами.
// Обычная ссылка при повторном клике не срабатывает, потому что адрес уже такой же.
function goToBlock(e: React.MouseEvent, href: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // открытие в новой вкладке не трогаем
  const [path, id] = href.split("#");
  if (!id || window.location.pathname !== path) return;
  const block = document.getElementById(id);
  if (!block) return;
  e.preventDefault();
  if (window.location.hash !== `#${id}`) window.history.pushState(null, "", href);
  block.scrollIntoView();
}

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Шапка закреплена сверху; как только страницу прокрутили, фон становится полупрозрачным
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* декоративный светлый круг слева сверху: прокручивается вместе со страницей */}
      <div className="pointer-events-none breathe absolute -left-24 -top-24 z-40 h-72 w-72 rounded-full bg-mint-soft" />
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled ? "bg-white/80 backdrop-blur-sm" : ""}`}
    >
      <div className="relative mx-auto flex max-w-[1240px] items-center justify-between px-6 py-6 lg:px-10">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const isOpen = open === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpen(item.label)}
                onMouseLeave={() => setOpen(null)}
              >
                {item.href ? (
                  <Link href={item.href} onClick={(e) => goToBlock(e, item.href!)} className="link-line text-lg font-bold text-ink transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                ) : (
                  <button className={`link-line text-lg font-bold text-ink transition-colors hover:text-primary ${isOpen ? "is-active" : ""}`}>
                    {item.label}
                  </button>
                )}

                {item.children && (
                  <Dropdown open={isOpen} shift={item.shift}>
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
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-6">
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
            {/* Мобильное меню повторяет десктопное: те же пункты, те же вложенные страницы и кнопка «Связаться».
                Что скрыто в шапке на компьютере — скрыто и здесь. */}
            <ul className="flex flex-col gap-4 pb-6">
              {nav.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        goToBlock(e, item.href!);
                        setMobile(false);
                      }}
                      className="text-lg font-bold text-ink"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-lg font-bold text-ink">{item.label}</span>
                  )}
                  {item.children && (
                    <ul className="mt-2 flex flex-col gap-2 border-l-2 border-mint pl-4">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={() => setMobile(false)} className="text-base text-ink">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  onClick={() => setMobile(false)}
                  className="inline-flex rounded-full bg-primary px-8 py-2.5 text-lg font-medium text-white"
                >
                  Связаться
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}
