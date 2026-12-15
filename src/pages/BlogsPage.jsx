import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowUpRight } from "lucide-react";
import { FadeUp, SectionLabel } from "../components/MotionPrimitives";
import { blogsData } from "../data/blogs";

export default function BlogsPage() {
  const [query, setQuery] = useState("");

  const filteredBlogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return blogsData;
    return blogsData.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="pt-32 pb-24 sm:pt-40 sm:pb-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <SectionLabel>Blog</SectionLabel>
            <h1 className="mt-3 text-4xl sm:text-6xl font-semibold tracking-tight text-[#f5f5f7]">
              Ideas <span className="text-[#f45b0a]">&</span> Thoughts
            </h1>
            <p className="mt-4 text-base sm:text-xl text-[#a4a4ab] leading-relaxed">
              Notes from my little corner of the internet — on design, Framer,
              and figuring things out as I go.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#636366] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blogs"
              className="w-full rounded-full bg-[#1c1c1e] border border-white/[0.08] pl-11 pr-5 py-3 text-sm text-[#f5f5f7] placeholder-[#636366] focus:outline-none focus:border-[#f45b0a]"
            />
          </div>
        </FadeUp>

        {filteredBlogs.length === 0 ? (
          <div className="rounded-3xl bg-[#1c1c1e] border border-white/[0.08] p-12 text-center">
            <p className="text-[#a4a4ab]">
              No articles matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 text-sm text-[#f45b0a] hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredBlogs.map((blog, idx) => (
              <FadeUp key={blog.slug} delay={Math.min(idx * 0.05, 0.25)}>
                <Link
                  to={`/blogs/${blog.slug}`}
                  className="group flex flex-col h-full rounded-3xl bg-[#1c1c1e] border border-white/[0.08] hover:border-[#f45b0a]/50 overflow-hidden transition-all duration-300"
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
                      <div className="flex items-center gap-2.5 text-xs text-[#a4a4ab] mb-3">
                        <span>{blog.readTime}</span>
                        <span>·</span>
                        <span>{blog.date}</span>
                        {blog.isNew && (
                          <span className="px-2 py-0.5 rounded-full bg-[#ff9a521f] text-[#f45b0a] font-medium">
                            New
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl font-semibold text-[#f5f5f7] group-hover:text-[#f45b0a] transition-colors leading-snug">
                        {blog.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#a4a4ab] leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f45b0a]">
                      Read more <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
