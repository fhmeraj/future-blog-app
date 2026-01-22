import { useBlog, useDeleteBlog } from "../hooks/useBlogs";
import { Button } from "./ui/button";
import { Trash2, Calendar, User, Clock } from "lucide-react";

interface BlogDetailProps {
  id: string | null;
}

export const BlogDetail = ({ id }: BlogDetailProps) => {
  const { data: blog, isLoading, error } = useBlog(id || "");
  const deleteBlogMutation = useDeleteBlog();

  const handleDelete = () => {
    if (id && confirm("Are you sure you want to delete this blog?")) {
      deleteBlogMutation.mutate(id);
    }
  };

  if (!id) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-slate-200" />
        </div>
        <p className="font-semibold text-lg">Select an article to start reading</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="p-12 space-y-8 h-full">
        <div className="space-y-4">
          <div className="h-4 w-32 bg-gray-100 rounded-full animate-pulse" />
          <div className="h-12 w-3/4 bg-gray-100 rounded-lg animate-pulse" />
        </div>
        <div className="h-96 w-full bg-gray-100 rounded-2xl animate-pulse" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-2/3 bg-gray-100 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return <div className="p-12 text-center text-red-500 font-medium">Unable to load article</div>;
  }

  return (
    <div className="w-full bg-white article-content">
      {/* Hero Image */}
      <div className="w-full h-80 relative group">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://placehold.co/1200x600/f3f4f6/a3a3a3?text=Cover+Image';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
      </div>

      <div className="px-10 py-10 max-w-4xl mx-auto -mt-20 relative bg-white rounded-t-3xl shadow-sm min-h-[500px]">

        {/* Header */}
        <div className="mb-8 border-b border-gray-100 pb-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex gap-3">
              {blog.category.map(cat => (
                <span key={cat} className="px-3 py-1 bg-accent text-accent-foreground text-[11px] font-bold tracking-widest uppercase rounded-full">
                  {cat}
                </span>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              className="text-red-400 hover:text-red-600 hover:bg-red-50"
              disabled={deleteBlogMutation.isPending}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.15]">
            {blog.title}
          </h1>

          <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              <span className="text-slate-700">CA Monk Team</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{new Date(blog.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>5 min read</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-lg prose-slate prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-primary/80 max-w-none">
          <p className="lead text-xl text-slate-600 mb-8 font-medium italic border-l-4 border-primary pl-4">
            {blog.description}
          </p>
          <div className="whitespace-pre-line text-slate-700 leading-8">
            {blog.content}
          </div>
        </div>

        {/* Footer / Tags */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Share this article</h3>
          <div className="flex gap-2">
            {/* Social placeholders */}
            <div className="w-10 h-10 rounded-full bg-slate-100 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors cursor-pointer">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors cursor-pointer">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
