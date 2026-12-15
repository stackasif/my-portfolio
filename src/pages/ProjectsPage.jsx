import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FadeUp, SectionLabel } from "../components/MotionPrimitives";
import { projectsData } from "../data/projects";

export default function ProjectsPage() {
  return (
    <main className="pt-32 pb-24 sm:pt-40 sm:pb-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="max-w-3xl mb-16">
          <SectionLabel>Works</SectionLabel>
          <h1 className="mt-3 text-4xl sm:text-6xl font-semibold tracking-tight text-[#f5f5f7]">
            Selected Experiments<span className="text-[#f45b0a]">.</span>
          </h1>
          <p className="mt-5 text-base sm:text-xl text-[#a4a4ab] leading-relaxed">
            A collection of websites I've built, ideas I've explored, and
            projects that reflect how I approach the web.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsData.map((project, idx) => (
            <FadeUp key={project.slug} delay={idx * 0.08}>
              <Link
                to={`/projects/${project.slug}`}
                className="group flex flex-col h-full rounded-3xl bg-[#1c1c1e] border border-white/[0.08] hover:border-[#f45b0a]/50 overflow-hidden transition-all duration-300"
              >
                <div className="aspect-[16/11] overflow-hidden bg-[#0d0d0e]">
                  <img
                    src={project.mockupImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#a4a4ab] mb-2">
                      <span>© {project.year}</span>
                      <span>·</span>
                      <span>{project.method}</span>
                      <span>·</span>
                      <span className="text-[#f45b0a]">{project.category}</span>
                    </div>
                    <h2 className="text-2xl font-semibold text-[#f5f5f7] group-hover:text-[#f45b0a] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#a4a4ab] leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center justify-between text-xs font-medium text-[#f5f5f7]">
                    <span>View case study</span>
                    <ArrowUpRight className="w-4 h-4 text-[#f45b0a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeUp delay={0.15} className="mt-24">
          <div className="rounded-3xl bg-[#1c1c1e] border border-white/[0.08] p-10 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#f5f5f7]">
                Got new idea<span className="text-[#f45b0a]">?</span>
              </h2>
              <p className="mt-2 text-base sm:text-lg text-[#a4a4ab]">
                Good ideas deserve to be built.
              </p>
            </div>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 bg-[#f45b0a] hover:bg-[#d94b08] text-[#f5f5f7] font-medium px-7 py-3.5 rounded-full transition-colors shrink-0"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>
      </div>
    </main>
  );
}
