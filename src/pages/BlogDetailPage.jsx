import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, Calendar, User } from "lucide-react";
import { FadeUp } from "../components/MotionPrimitives";
import { blogsData } from "../data/blogs";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const index = blogsData.findIndex((b) => b.slug === slug);

  if (index === -1) {
    return <Navigate to="/blogs" replace />;
  }

  const blog = blogsData[index];
  const prevBlog = index > 0 ? blogsData[index - 1] : null;
  const nextBlog = index < blogsData.length - 1 ? blogsData[index + 1] : null;

  return (
    <main className="pt-32 pb-24 sm:pt-40 sm:pb-32 px-5 sm:px-8">
      <article className="max-w-3xl mx-auto">
        <FadeUp>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View all blogs</span>
          </Link>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#f5f5f7] leading-[1.15]">
            {blog.title}
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-[#a4a4ab] leading-relaxed">
            {blog.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[#a4a4ab] py-5 border-y border-white/[0.08]">
            <span className="inline-flex items-center gap-2 text-[#f5f5f7] font-medium">
              <User className="w-4 h-4 text-[#f45b0a]" />
              {blog.author}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#636366]" />
              {blog.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#636366]" />
              {blog.readTime}
            </span>
          </div>
        </FadeUp>

        {/* Cover Image */}
        <FadeUp delay={0.08} className="mt-10">
          <div className="rounded-3xl overflow-hidden bg-[#1c1c1e] border border-white/[0.08] p-2">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-auto rounded-2xl object-cover max-h-[460px]"
            />
          </div>
        </FadeUp>

        {/* Article Body */}
        <div className="mt-12 space-y-10">
          {blog.sections.map((section, idx) => (
            <FadeUp key={idx} delay={0.03}>
              <section className="space-y-4">
                {section.heading && (
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#f5f5f7] pt-2">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs &&
                  section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base sm:text-[17px] text-[#a4a4ab] leading-[1.8]"
                    >
                      {p}
                    </p>
                  ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pl-5 list-disc marker:text-[#f45b0a] py-2">
                    {section.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-base sm:text-[17px] text-[#f5f5f7]/90 leading-relaxed"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {section.afterBullets &&
                  section.afterBullets.map((p, aIdx) => (
                    <p
                      key={aIdx}
                      className="text-base sm:text-[17px] text-[#a4a4ab] leading-[1.8]"
                    >
                      {p}
                    </p>
                  ))}
              </section>
            </FadeUp>
          ))}
        </div>

        {/* Bottom Blog Navigation */}
        <FadeUp className="mt-16 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {prevBlog && (
              <Link
                to={`/blogs/${prevBlog.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] border border-white/[0.08] text-sm text-[#f5f5f7] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </Link>
            )}
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1c1c1e] hover:bg-[#2c2c2e] border border-white/[0.08] text-sm text-[#a4a4ab] hover:text-[#f5f5f7] transition-colors"
            >
              View all blogs
            </Link>
          </div>

          {nextBlog && (
            <Link
              to={`/blogs/${nextBlog.slug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#f45b0a] hover:bg-[#d94b08] text-sm font-medium text-[#f5f5f7] transition-colors"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </FadeUp>
      </article>
    </main>
  );
}
