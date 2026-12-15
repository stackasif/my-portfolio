import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FadeUp } from "../components/MotionPrimitives";
import { projectsData } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const otherProjects = projectsData.filter((p) => p.slug !== slug);

  return (
    <main className="pt-32 pb-24 sm:pt-40 sm:pb-32 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <FadeUp>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all works</span>
          </Link>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#f5f5f7]">
            {project.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-[#a4a4ab] max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          {/* Metadata Grid */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-white/[0.08]">
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#636366] mb-1">
                Project Category
              </span>
              <span className="text-sm font-medium text-[#f5f5f7]">
                {project.category}
              </span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#636366] mb-1">
                Build Method
              </span>
              <span className="text-sm font-medium text-[#f5f5f7]">
                {project.method}
              </span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#636366] mb-1">
                Year
              </span>
              <span className="text-sm font-medium text-[#f5f5f7]">
                {project.year}
              </span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#636366] mb-1">
                Live Website
              </span>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#f45b0a] hover:underline"
              >
                <span>Visit Website</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </FadeUp>

        {/* Hero Mockup */}
        <FadeUp delay={0.1} className="mt-12">
          <div className="rounded-3xl overflow-hidden bg-[#1c1c1e] border border-white/[0.08] p-2 sm:p-3">
            <img
              src={project.mockupImage}
              alt={`${project.title} mockup`}
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </FadeUp>

        {/* Case Study Sections */}
        <div className="mt-16 space-y-14">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#f5f5f7] mb-4">
              Project Overview
            </h2>
            <div className="space-y-4 text-[#a4a4ab] text-base sm:text-lg leading-relaxed">
              {project.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </FadeUp>

          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#f5f5f7] mb-4">
              The Concept
            </h2>
            <p className="text-[#a4a4ab] text-base sm:text-lg leading-relaxed">
              {project.concept}
            </p>
          </FadeUp>

          {/* Screenshots */}
          {project.screenshots && project.screenshots.length > 0 && (
            <FadeUp className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.screenshots.map((src, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-[#1c1c1e] border border-white/[0.08] p-2"
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="w-full h-auto rounded-xl object-cover"
                  />
                </div>
              ))}
            </FadeUp>
          )}

          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#f5f5f7] mb-4">
              Design Direction
            </h2>
            <p className="text-[#a4a4ab] text-base sm:text-lg leading-relaxed">
              {project.designDirection}
            </p>
          </FadeUp>

          {project.visualStyle && (
            <FadeUp>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#f5f5f7] mb-6">
                Visual Style
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {project.visualStyle.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#1c1c1e] border border-white/[0.08] p-6"
                  >
                    <h3 className="text-lg font-semibold text-[#f5f5f7] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#a4a4ab] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>
          )}

          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#f5f5f7] mb-6">
              Key Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#1c1c1e] border border-white/[0.08] p-5 flex items-start gap-3.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#f45b0a] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-[#f5f5f7]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#a4a4ab] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* More Projects */}
        <FadeUp className="mt-24 pt-16 border-t border-white/[0.08]">
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#f5f5f7] mb-8">
            More Projects<span className="text-[#f45b0a]">.</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                to={`/projects/${other.slug}`}
                className="group rounded-3xl bg-[#1c1c1e] border border-white/[0.08] hover:border-[#f45b0a]/50 overflow-hidden transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0d0d0e]">
                  <img
                    src={other.mockupImage}
                    alt={other.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#a4a4ab]">
                      © {other.year} · {other.method}
                    </span>
                    <h3 className="text-xl font-semibold text-[#f5f5f7] group-hover:text-[#f45b0a] transition-colors">
                      {other.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#a4a4ab] group-hover:text-[#f45b0a]" />
                </div>
              </Link>
            ))}
          </div>
        </FadeUp>
      </div>
    </main>
  );
}
