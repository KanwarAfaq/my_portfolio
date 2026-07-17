import { useFetch } from "../hooks/useFetch";

export default function Blog() {
  // We will call the Python endpoint "posts" 
  const { data: posts, isLoading, error } = useFetch("posts");

  return (
    <section id="blog" className="py-24 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2">From the desk</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Latest Articles</h2>
            <a href="#all-posts" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              View all posts →
            </a>
          </div>
        </div>

        {/* Error Handling */}
        {error && (
          <div className="text-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-100 dark:border-red-900 mb-8">
            Failed to load articles. Please check your backend connection.
          </div>
        )}

        {/* Loading Spinner */}
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          /* Grid of Blog Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts && posts.map((post) => (
              <a 
                key={post.id} 
                href={`#post/${post.slug}`}
                className="group flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 cursor-pointer"
              >
                {/* Tags */}
                {post.tags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {/* If tags is a string from the DB, we parse it. If it's an array, we map it directly. */}
                    {(typeof post.tags === 'string' ? JSON.parse(post.tags) : post.tags).map((tag, index) => (
                      <span 
                        key={index}
                        className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Title & Excerpt */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Footer (Pushed to bottom using mt-auto) */}
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                    <span>📅 {post.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                    <span>⏱️ {post.read_time}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}