import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "../data/site";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashNav = (e, hash) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/" + hash);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#0d0d0e] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <Link
                to="/"
                className="inline-flex items-baseline gap-0.5 text-2xl font-semibold tracking-tight text-[#f5f5f7]"
              >
                <span>aniwebcraft</span>
                <span className="text-xs text-[#f45b0a] font-medium ml-0.5">©</span>
              </Link>
              <p className="mt-3 text-sm text-[#a4a4ab] max-w-xs leading-relaxed">
                Turning bold ideas into memorable websites built to stand out,
                capture attention, and leave a lasting impression.
              </p>
            </div>
          </div>

          {/* Menu */}
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-widest text-[#636366] font-medium mb-4">
              Menu
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="/#aboutme"
                  onClick={(e) => handleHashNav(e, "#aboutme")}
                  className="text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
                >
                  Works
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => handleHashNav(e, "#services")}
                  className="text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <Link
                  to="/blogs"
                  className="text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleHashNav(e, "#contact")}
                  className="text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-[#636366] font-medium mb-4">
              Socials
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors group"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact me / Hire me */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-6">
            <div className="md:text-right">
              <h4 className="text-xs uppercase tracking-widest text-[#636366] font-medium mb-3">
                Contact me
              </h4>
              <a
                href="/#contact"
                onClick={(e) => handleHashNav(e, "#contact")}
                className="inline-flex items-center gap-2 bg-[#f45b0a] hover:bg-[#d94b08] text-[#f5f5f7] text-sm font-medium px-6 py-3 rounded-full transition-all duration-200"
              >
                <span>Hire me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#636366]">
          <p>©2026 Aniwebcraft</p>

          <div className="flex items-center gap-2 text-[#a4a4ab]">
            <span className="w-2 h-2 rounded-full bg-[#30d158] animate-pulse-dot" />
            <span>{siteConfig.availability}</span>
          </div>

          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
