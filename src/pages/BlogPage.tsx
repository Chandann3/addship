import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { BlogPost } from '../types';
import { BLOGS_DATA } from '../data/blogs';
import { lockScroll } from '../lib/scroll';

interface BlogPageProps {
  onOpenBooking: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onOpenBooking }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [search, setSearch] = useState('');

  React.useEffect(() => {
    lockScroll(!!selectedPost);
    return () => {
      lockScroll(false);
    };
  }, [selectedPost]);

  const filteredPosts = BLOGS_DATA.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="py-16 bg-[#0D0D0D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#FF002B]/30 text-xs font-bold text-[#FF002B] uppercase tracking-widest">
            <span>📚 Growth Blueprints & Insights</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
            Performance Marketing <span className="text-[#FF002B]">Mastery</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400">
            Field-tested Meta ad scaling frameworks, landing page CRO principles, and WhatsApp retention strategies.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search growth articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#141414] border border-neutral-800 rounded-2xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF002B]"
          />
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="bg-[#141414] hover:bg-[#1A1A1A] border border-neutral-800 hover:border-[#FF002B]/60 p-6 rounded-3xl transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] text-neutral-400 font-bold mb-3">
                  <span className="text-[#FF002B] bg-[#FF002B]/10 px-2.5 py-0.5 rounded-full border border-[#FF002B]/30">
                    {post.category}
                  </span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-lg font-bold text-white hover:text-[#FF002B] transition-colors mb-2">
                  {post.title}
                </h3>

                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                <span>{post.date}</span>
                <span className="text-[#FF002B] font-bold">Read Blueprint &rarr;</span>
              </div>
            </div>
          ))}
        </div>

        {/* Post Modal Reader */}
        {selectedPost && typeof document !== 'undefined' && createPortal(
          <div 
            data-lenis-prevent
            data-lenis-prevent-touch
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain animate-in fade-in duration-200"
          >
            <div 
              data-lenis-prevent
              data-lenis-prevent-touch
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl my-auto max-h-[85vh] overflow-y-auto overscroll-contain"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>

              <div className="space-y-4 text-xs">
                <span className="text-[10px] font-bold text-[#FF002B] uppercase bg-[#FF002B]/10 px-2.5 py-1 rounded-full border border-[#FF002B]/30">
                  {selectedPost.category}
                </span>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                  {selectedPost.title}
                </h2>

                <div className="flex items-center gap-3 text-neutral-400 border-b border-neutral-800 pb-4">
                  <span>By {selectedPost.author}</span>
                  <span>•</span>
                  <span>{selectedPost.date}</span>
                  <span>•</span>
                  <span>{selectedPost.readTime}</span>
                </div>

                <div className="text-neutral-300 leading-relaxed space-y-3 whitespace-pre-line text-sm pt-2">
                  {selectedPost.content}
                </div>

                <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setSelectedPost(null);
                      onOpenBooking();
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#FF002B] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Apply Strategy to Your Brand &rarr;
                  </button>
                  <button onClick={() => setSelectedPost(null)} className="text-neutral-400 hover:text-white">
                    Close Article
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      </div>
    </div>
  );
};
