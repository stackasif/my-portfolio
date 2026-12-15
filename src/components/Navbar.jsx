import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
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
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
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
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1c1c1e] border border-white/[0.08] text-[#f5f5f7]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#1c1c1e]/95 backdrop-blur-xl border-b border-white/[0.08] px-6 py-6 flex flex-col gap-4"
          >
            <a
              href="/#aboutme"
              onClick={(e) => handleHashNav(e, "#aboutme")}
              className="text-base text-[#f5f5f7] py-1"
            >
              About
            </a>
            <Link to="/projects" className="text-base text-[#f5f5f7] py-1">
              Works
            </Link>
            <a
              href="/#services"
              onClick={(e) => handleHashNav(e, "#services")}
              className="text-base text-[#f5f5f7] py-1"
            >
              Services
            </a>
            <Link to="/blogs" className="text-base text-[#f5f5f7] py-1">
              Blog
            </Link>
            <a
              href="/#contact"
              onClick={(e) => handleHashNav(e, "#contact")}
              className="mt-2 inline-flex items-center justify-center gap-1.5 bg-[#f45b0a] hover:bg-[#d94b08] text-[#f5f5f7] text-sm font-medium px-5 py-3 rounded-full"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
