import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

export default function Blog() {
  const { data: posts, isLoading, error } = useFetch("posts");

  return (
    <section id="blog" className="py-24 bg-slate-50 dark:bg-[#0f172a] border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Latest Articles</h2>
        </div>

        {error && <div className="text-red-500">Failed to load articles.</div>}
        {isLoading && <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500 mx-auto"></div>}

        <div className="space-y-6">
          {posts && posts.map((post) => {
            // Split tags by comma, just like we did for skills!
            const tagsList = Array.isArray(post.tags) 
  ? post.tags 
  : (typeof post.tags === 'string' ? post.tags.split(',').map(t => t.trim()) : []);

            return (
              <div 
                key={post.id} 
                className="bg-white dark:bg-[#161f33] rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Meta info */}
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {post.read_time}
                  </div>
                </div>

                {/* Title & Excerpt */}
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {post.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Bottom Row: Tags & Link */}
                <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
                  <div className="flex flex-wrap gap-2">
                    {tagsList.map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1 rounded-full border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center gap-1"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* The React Router Link uses the slug to navigate */}
                  <Link 
                    to={`/post/${post.slug}`} 
                    className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm flex items-center gap-1 hover:underline"
                  >
                    Read Article 
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}