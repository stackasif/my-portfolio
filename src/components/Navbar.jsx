import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navMode, setNavMode] = useState("top"); // "top" | "hero-glass" | "solid"
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (location.pathname === "/") {
        const heroEl = document.querySelector("main > section");
        const heroBottom = heroEl
          ? heroEl.getBoundingClientRect().bottom
          : window.innerHeight;
        if (heroBottom > 80) {
          setNavMode(y > 20 ? "hero-glass-scrolled" : "hero-glass");
          return;
        }
      }

      setNavMode(y > 20 ? "solid" : "hero-glass");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleHashNav = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/" + hash);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navMode === "solid" ? "bg-[#0d0d0e]/85 backdrop-blur-xl" : ""
        }`}
    >
      {/* Feathered glass blur layer that merges smoothly into the hero */}
      {navMode !== "solid" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-28 bg-[#0d0d0e]/15 backdrop-blur-[6px]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 45%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 45%, transparent 100%)",
          }}
        />
      )}
      <div className="relative z-50 max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-baseline gap-0.5 text-xl font-semibold tracking-tight text-[#f5f5f7] hover:opacity-90 transition-opacity"
        >
          <span>stackedasif</span>
          <span className="text-xs text-[#f45b0a] font-medium ml-0.5">©</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 bg-[#1c1c1e]/75 backdrop-blur-md border border-white/[0.08] px-6 py-2.5 rounded-full">
          <a
            href="/#aboutme"
            onClick={(e) => handleHashNav(e, "#aboutme")}
            className="text-sm text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
          >
            About
          </a>
          <Link
            to="/projects"
            className={`text-sm transition-colors ${location.pathname.startsWith("/projects")
              ? "text-[#f5f5f7] font-medium"
              : "text-[#a4a4ab] hover:text-[#f5f5f7]"
              }`}
          >
            Works
          </Link>
          <a
            href="/#services"
            onClick={(e) => handleHashNav(e, "#services")}
            className="text-sm text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
          >
            Services
          </a>
          <Link
            to="/blogs"
            className={`text-sm transition-colors ${location.pathname.startsWith("/blogs")
              ? "text-[#f5f5f7] font-medium"
              : "text-[#a4a4ab] hover:text-[#f5f5f7]"
              }`}
          >
            Blog
          </Link>
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="/#contact"
            onClick={(e) => handleHashNav(e, "#contact")}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#f45b0a] hover:bg-[#d94b08] text-[#f5f5f7] text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200 shadow-[0_0_24px_rgba(244,91,10,0.25)] hover:shadow-[0_0_30px_rgba(244,91,10,0.45)]"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden relative inline-flex flex-col items-end justify-center w-9 h-9 gap-1.5 cursor-pointer"
          >
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: 45, y: 4, width: 22 }
                  : { rotate: 0, y: 0, width: 24 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[1.5px] bg-[#f5f5f7] rounded-full origin-center"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: -45, y: -3.5, width: 22 }
                  : { rotate: 0, y: 0, width: 16 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[1.5px] bg-[#f5f5f7] rounded-full origin-center"
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Subtle backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px]"
            />

            {/* Right-aligned rounded drawer */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, y: -16, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden fixed top-0 right-0 z-40 w-[74%] max-w-[300px] bg-[#0d0d0e] border-l border-b border-white/[0.08] rounded-bl-3xl pt-24 pb-8 px-7 shadow-2xl flex flex-col gap-6"
            >
              {[
                { label: "About", type: "hash", to: "#aboutme" },
                { label: "Works", type: "link", to: "/projects" },
                { label: "Services", type: "hash", to: "#services" },
                { label: "Blog", type: "link", to: "/blogs" },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.06 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {item.type === "hash" ? (
                    <a
                      href={`/${item.to}`}
                      onClick={(e) => handleHashNav(e, item.to)}
                      className="flex items-center gap-4 text-2xl font-normal text-[#f5f5f7] hover:text-[#f45b0a] transition-colors"
                    >
                      <span className="w-5 h-[2px] bg-[#f45b0a] shrink-0" />
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="flex items-center gap-4 text-2xl font-normal text-[#f5f5f7] hover:text-[#f45b0a] transition-colors"
                    >
                      <span className="w-5 h-[2px] bg-[#f45b0a] shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  )}
                </motion.div>
              ))}

              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                href="/#contact"
                onClick={(e) => handleHashNav(e, "#contact")}
                className="mt-2 group inline-flex items-center justify-between gap-2 bg-[#0d0d0e] border border-[#f5f5f7]/10 p-1 rounded-[12px] w-full"
              >
                <span className="flex-1 text-center bg-[#f45b0a] group-hover:bg-[#d94b08] text-[#f5f5f7] text-sm font-normal px-4 py-2.5 rounded-[9px] transition-colors">
                  Start a project
                </span>
                <ChevronRight className="w-4 h-4 text-[#f5f5f7] mr-1.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
