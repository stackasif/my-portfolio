import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  Sparkles,
  CheckCircle2,
  Compass,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";
import { FadeUp, SectionLabel } from "../components/MotionPrimitives";
import { siteConfig } from "../data/site";
import { projectsData } from "../data/projects";
import { blogsData } from "../data/blogs";
import LiquidFluid from "../components/LiquidFluid";

const workflowIcons = [Compass, PenTool, Code2, Rocket];

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    need: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const featuredProjects = projectsData.slice(0, 2);
  const featuredBlogs = blogsData.slice(0, 3);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <main className="overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="relative lg:h-screen w-full flex overflow-hidden bg-[#0d0d0e]">
        {/* Full-bleed background image + interactive liquid distortion & subtle dark scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/hero.png"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0">
            <LiquidFluid
              IMAGE_SRC="/images/hero.png"
              DISTORTION={0.0008}
              TRANSPARENT={false}
              BACK_COLOR="#000000"
              USE_BRAND_COLORS={true}
              BRAND_COLORS={["#f45b0a", "#d94b08", "#b83b05"]}
              BRAND_COLOR_INTENSITY={0.14}
              DENSITY_DISSIPATION={2.4}
              SPLAT_RADIUS={0.14}
              BLOOM={false}
              SUNRAYS={false}
              AUTOPLAY={false}
              KEYBOARD_COLOR_NAV={false}
            />
          </div>
          <div className="absolute inset-0 bg-[#0d0d0e]/35" />
        </div>

        {/* Mobile subtle top black shadow layer */}
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute top-0 inset-x-0 h-44 z-[1] bg-gradient-to-b from-[#0d0d0e]/85 via-[#0d0d0e]/40 to-transparent"
        />

        {/* Left half dark glassmorphism blur feathered into navbar */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-12 bottom-0 left-0 w-1/2 z-[1] bg-[#0d0d0e]/15 backdrop-blur-[6px] border-r border-[#f5f5f7]/10"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 72px)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 72px)",
          }}
        />

        {/* Bottom-aligned Hero Container */}
        <div className="relative z-[2] w-full flex flex-col lg:grid lg:grid-cols-2 lg:items-end justify-end gap-7 lg:gap-0 px-5 pt-32 pb-8 lg:pt-20 lg:px-0 lg:pb-8">
          {/* Left Column: Eyebrow + H1 + Support Text */}
          <div className="flex flex-col items-start gap-4 max-w-[550px] lg:max-w-none lg:pl-10 lg:pr-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5"
            >
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f45b0a] opacity-50" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#f45b0a]" />
              </span>
              <span className="text-sm text-[#f5f5f7] font-normal">
                ASIF · Rapid Web Builder
              </span>
            </motion.div>

            <h1 className="font-display text-[28px] sm:text-[36px] lg:text-[44px] font-light tracking-[-0.02em] leading-[1.2] text-[#f5f5f7]">
              {["I", "build", "websites", "tough", "to", "ignore"].map(
                (word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                )
              )}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-sm sm:text-base font-light text-[#98989d] leading-[1.6]"
            >
              I turn ideas into polished, memorable websites with thoughtful
              design, smooth interactions, and a clear sense of personality.
            </motion.p>
          </div>

          {/* Right Column: CTA Buttons + Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-5 lg:gap-8 w-full lg:pl-4 lg:pr-10"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-between gap-2 bg-[#0d0d0e] border border-[#f5f5f7]/10 p-1 rounded-[12px] w-full sm:w-auto transition-colors hover:border-[#f5f5f7]/20"
              >
                <span className="flex-1 sm:flex-initial text-center bg-[#f45b0a] group-hover:bg-[#d94b08] text-[#f5f5f7] text-sm font-normal px-5 py-2.5 lg:py-2 rounded-[9px] transition-colors">
                  View my work
                </span>
                <ChevronRight className="w-4 h-4 text-[#f5f5f7] mr-1.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </Link>
              <a
                href="#aboutme"
                className="inline-flex items-center justify-center bg-[#0d0d0e]/70 hover:bg-[#1c1c1e] border border-[#f5f5f7]/15 text-[#f5f5f7] text-sm font-normal px-5 py-3 lg:py-2.5 rounded-[12px] transition-colors w-full sm:w-auto"
              >
                About me
              </a>
            </div>

            <div className="inline-flex items-center gap-2 shrink-0 pb-1 self-end lg:self-auto">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#30d158] opacity-50" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#34c759]" />
              </span>
              <span className="text-sm text-[#f5f5f7] font-normal whitespace-nowrap">
                Available for new projects
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="border-y border-white/[0.08] bg-[#1c1c1e]/40 py-2.5 sm:py-4 overflow-hidden">
        <div className="animate-marquee items-center gap-6 sm:gap-10">
          {[...Array(4)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-6 sm:gap-10 shrink-0 pr-6 sm:pr-10">
              {siteConfig.marqueeItems.map((item, idx) => (
                <div key={`${loopIdx}-${idx}`} className="flex items-center gap-6 sm:gap-10">
                  <span className="text-xs sm:text-base font-normal tracking-wide text-[#a4a4ab] uppercase">
                    {item}
                  </span>
                  <span className="text-[#f45b0a] text-sm sm:text-lg">*</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ================= ABOUT ME ================= */}
      <section id="aboutme" className="py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <SectionLabel>About</SectionLabel>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#f5f5f7]">
              About me<span className="text-[#f45b0a]">.</span>
            </h2>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Avatar Card */}
            <FadeUp delay={0.08} className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-[#1c1c1e] border border-white/[0.08] p-3">
                <img
                  src="/images/asif.png"
                  alt="Asif - Asifwebcraft"
                  className="w-full aspect-square object-cover rounded-2xl"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <span className="text-sm font-medium text-[#f5f5f7]">
                    Asif ~ Asifwebcraft
                  </span>
                  <span className="text-xs text-[#a4a4ab]">Rapid Web Builder</span>
                </div>
              </div>
            </FadeUp>

            {/* Bio & Toolkit */}
            <FadeUp delay={0.14} className="lg:col-span-7 space-y-8">
              <div className="space-y-5 text-lg sm:text-2xl text-[#a4a4ab] leading-relaxed font-normal">
                <p>
                  <span className="text-[#f5f5f7] font-medium">Hey! I’m Asif</span>
                  , a freelance web creator focused on building modern, polished
                  websites with personality. I primarily work with{" "}
                  <span className="text-[#f5f5f7] font-medium">Framer</span>,
                  creating thoughtful layouts, smooth interactions, and refined
                  web experiences.
                </p>
                <p>
                  <span className="text-[#f5f5f7] font-medium">Vibe coding</span>{" "}
                  is another workflow I use when a project needs more custom
                  functionality or experimentation.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#f45b0a] hover:bg-[#d94b08] text-[#f5f5f7] font-medium px-6 py-3 rounded-full transition-colors"
                >
                  <span>Hire me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Toolkit */}
              <div className="pt-6 border-t border-white/[0.08]">
                <h3 className="text-sm uppercase tracking-widest text-[#636366] font-medium mb-4">
                  My toolkit.
                </h3>
                <div className="flex flex-wrap gap-3">
                  {siteConfig.toolkit.map((tool) => (
                    <a
                      key={tool.name}
                      href={tool.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1c1c1e] hover:bg-[#2c2c2e] border border-white/[0.08] text-sm text-[#f5f5f7] transition-colors group"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#f45b0a]" />
                      <span>{tool.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#636366] group-hover:text-[#f5f5f7] transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* My workflow */}
          <FadeUp delay={0.18} className="mt-20">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#f5f5f7] mb-8">
              My workflow<span className="text-[#f45b0a]">.</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {siteConfig.workflow.map((item, idx) => {
                const Icon = workflowIcons[idx];
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-[#1c1c1e] border border-white/[0.08] p-6 flex flex-col justify-between gap-6 hover:border-[#f45b0a]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#f45b0a] bg-[#ff9a521f] px-2.5 py-1 rounded-full">
                        {item.step}
                      </span>
                      <Icon className="w-5 h-5 text-[#a4a4ab]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-[#f5f5f7]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#a4a4ab]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ================= SELECTED WORKS ================= */}
      <section className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>Projects</SectionLabel>
              <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#f5f5f7]">
                Selected works<span className="text-[#f45b0a]">.</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f5f5f7] bg-[#1c1c1e] hover:bg-[#2c2c2e] border border-white/[0.08] px-5 py-2.5 rounded-full transition-colors self-start sm:self-auto"
            >
              <span>View all works</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <FadeUp key={project.slug} delay={idx * 0.08}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group block rounded-3xl bg-[#1c1c1e] border border-white/[0.08] hover:border-[#f45b0a]/50 overflow-hidden transition-all duration-300"
                >
                  <div className="aspect-[16/11] overflow-hidden bg-[#0d0d0e]">
                    <img
                      src={project.mockupImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#a4a4ab] mb-2">
                        <span>© {project.year}</span>
                        <span>·</span>
                        <span>{project.method}</span>
                        <span>·</span>
                        <span className="text-[#f45b0a]">{project.category}</span>
                      </div>
                      <h3 className="text-2xl font-semibold text-[#f5f5f7] group-hover:text-[#f45b0a] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <span className="w-11 h-11 rounded-full bg-[#2c2c2e] group-hover:bg-[#f45b0a] flex items-center justify-center text-[#f5f5f7] transition-colors shrink-0">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section
        id="services"
        className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.08] bg-[#1c1c1e]/25"
      >
        <div className="max-w-7xl mx-auto">
          <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>Services</SectionLabel>
              <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#f5f5f7]">
                What I Build<span className="text-[#f45b0a]">.</span>
              </h2>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium bg-[#f45b0a] hover:bg-[#d94b08] text-[#f5f5f7] px-6 py-3 rounded-full transition-colors self-start sm:self-auto"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteConfig.services.map((service, idx) => (
              <FadeUp key={service.number} delay={idx * 0.06}>
                <div className="h-full rounded-3xl bg-[#1c1c1e] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between gap-6 hover:border-[#f45b0a]/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono text-[#f45b0a]">
                      {service.number}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#2c2c2e] flex items-center justify-center text-[#a4a4ab]">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#f5f5f7] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-[#a4a4ab] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ================= THOUGHTS / BLOGS ================= */}
      <section className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>Thoughts</SectionLabel>
              <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#f5f5f7]">
                Beyond the Build<span className="text-[#f45b0a]">.</span>
              </h2>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f5f5f7] bg-[#1c1c1e] hover:bg-[#2c2c2e] border border-white/[0.08] px-5 py-2.5 rounded-full transition-colors self-start sm:self-auto"
            >
              <span>Explore all blogs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBlogs.map((blog, idx) => (
              <FadeUp key={blog.slug} delay={idx * 0.08}>
                <Link
                  to={`/blogs/${blog.slug}`}
                  className="group flex flex-col h-full rounded-3xl bg-[#1c1c1e] border border-white/[0.08] hover:border-[#f45b0a]/50 overflow-hidden transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#0d0d0e]">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-[#a4a4ab] mb-3">
                        <span>{blog.readTime}</span>
                        <span>·</span>
                        <span>{blog.date}</span>
                        {blog.isNew && (
                          <span className="px-2 py-0.5 rounded-full bg-[#ff9a521f] text-[#f45b0a] font-medium">
                            New
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-[#f5f5f7] group-hover:text-[#f45b0a] transition-colors leading-snug">
                        {blog.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#a4a4ab] line-clamp-3 leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f45b0a]">
                      Read article <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.08] bg-[#1c1c1e]/25"
      >
        <div className="max-w-7xl mx-auto">
          <FadeUp className="max-w-3xl mb-14">
            <SectionLabel>Contact</SectionLabel>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#f5f5f7]">
              Have a good idea? Let's make it real
              <span className="text-[#f45b0a]">.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#a4a4ab]">
              Tell me what you're thinking. Let's turn your idea into a website
              worth noticing.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contra Card */}
            <FadeUp delay={0.08} className="lg:col-span-5">
              <div className="h-full rounded-3xl bg-[#1c1c1e] border border-white/[0.08] p-8 flex flex-col justify-between gap-8">
                <div>
                  <span className="inline-block text-xs uppercase tracking-widest text-[#f45b0a] font-medium mb-3">
                    Prefer contra?
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#f5f5f7]">
                    Let's connect on Contra.
                  </h3>
                  <p className="mt-3 text-[#a4a4ab] leading-relaxed">
                    Explore my profile and let's discuss your next project.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={siteConfig.contraUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#f5f5f7] hover:bg-white text-[#0d0d0e] font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    <span>Hire me on Contra</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <p className="text-xs text-[#636366] text-center">
                    Or send a project enquiry using the form.
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Enquiry Form */}
            <FadeUp delay={0.14} className="lg:col-span-7">
              <div className="rounded-3xl bg-[#1c1c1e] border border-white/[0.08] p-8">
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-[#30d158] mx-auto" />
                    <h3 className="text-2xl font-semibold text-[#f5f5f7]">
                      Enquiry received!
                    </h3>
                    <p className="text-[#a4a4ab] max-w-md mx-auto">
                      Thanks, {formData.name}. Your project details have been
                      noted — expected replies within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", need: "", message: "" });
                      }}
                      className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2c2c2e] text-sm text-[#f5f5f7] hover:bg-[#3a3a3c] transition-colors"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-[#a4a4ab] mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full rounded-xl bg-[#0d0d0e] border border-white/[0.08] px-4 py-3 text-sm text-[#f5f5f7] placeholder-[#636366] focus:outline-none focus:border-[#f45b0a]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#a4a4ab] mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-xl bg-[#0d0d0e] border border-white/[0.08] px-4 py-3 text-sm text-[#f5f5f7] placeholder-[#636366] focus:outline-none focus:border-[#f45b0a]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#a4a4ab] mb-2">
                        What do you need?
                      </label>
                      <select
                        value={formData.need}
                        onChange={(e) =>
                          setFormData({ ...formData, need: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#0d0d0e] border border-white/[0.08] px-4 py-3 text-sm text-[#f5f5f7] focus:outline-none focus:border-[#f45b0a]"
                      >
                        <option value="">Select</option>
                        <option value="Business website">Business website</option>
                        <option value="Landing page">Landing page</option>
                        <option value="Portfolio">Portfolio</option>
                        <option value="Custom web build">Custom web build</option>
                        <option value="Something else">Something else</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#a4a4ab] mb-2">
                        Tell me about your project
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Share a brief overview of your idea, goals, and timeline..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#0d0d0e] border border-white/[0.08] px-4 py-3 text-sm text-[#f5f5f7] placeholder-[#636366] focus:outline-none focus:border-[#f45b0a] resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 bg-[#f45b0a] hover:bg-[#d94b08] text-[#f5f5f7] font-medium px-7 py-3.5 rounded-full transition-colors cursor-pointer"
                      >
                        <span>Send project enquiry</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      <span className="inline-flex items-center gap-2 text-xs text-[#a4a4ab]">
                        <Clock className="w-3.5 h-3.5 text-[#f45b0a]" />
                        Expected replies within 24 hours
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </main>
  );
}
