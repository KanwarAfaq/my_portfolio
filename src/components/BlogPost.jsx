import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useEffect } from "react";

export default function BlogPost() {
  // 1. Get the slug from the URL (e.g., /post/challenges-in-roman-urdu)
  const { slug } = useParams();
  
  // 2. Fetch all posts (in a larger app you'd fetch just the one, but this works perfectly for a portfolio)
  const { data: posts, isLoading, error } = useFetch("posts");

  // Scroll to top when the component loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div></div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">Error loading post.</div>;

  // 3. Find the specific post that matches the URL slug
  const post = posts?.find(p => p.slug === slug);

  if (!post) return <div className="min-h-screen flex items-center justify-center text-slate-500">Article not found.</div>;

  const tagsList = Array.isArray(post.tags) 
  ? post.tags 
  : (typeof post.tags === 'string' ? post.tags.split(',').map(t => t.trim()) : []);

  return (
    <article className="min-h-screen bg-white dark:bg-[#0f172a] pb-24">
      
      {/* Hero Header with dark overlay */}
      <div className="relative bg-slate-900 text-white pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto relative z-10">
          
          <Link to="/" className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Blog
          </Link>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            {post.title}
          </h1>
        </div>
        {/* Optional: Add an absolute positioned image with opacity here if you have a header image column in DB */}
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-12">
        {/* Metadata & Tags */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800 mb-12">
          
          <div className="flex items-center gap-6 text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {post.read_time}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {tagsList.map((tag, i) => (
              <span key={i} className="px-3 py-1 rounded-full border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm font-medium flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content Body */}
        {/* We split by \n to ensure paragraph breaks render correctly in HTML */}
        <div className="prose prose-lg dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed">
          {post.content && post.content.split('\\n').map((paragraph, index) => {
            // Handle markdown-style headers (## Header)
            if (paragraph.startsWith('## ')) {
              return <h2 key={index} className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">{paragraph.replace('## ', '')}</h2>;
            }
            if (paragraph.startsWith('### ')) {
              return <h3 key={index} className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-3">{paragraph.replace('### ', '')}</h3>;
            }
            if (paragraph.trim() === '') return null; // Skip empty lines
            
            return <p key={index} className="mb-6">{paragraph}</p>;
          })}
        </div>

      </div>
    </article>
  );
}