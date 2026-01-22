import { useBlogs } from "../hooks/useBlogs";
import { Card, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { cn } from "../lib/utils";

interface BlogListProps {
  onSelectBlog: (id: string) => void;
  selectedBlogId: string | null;
}

export const BlogList = ({ onSelectBlog, selectedBlogId }: BlogListProps) => {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <div className="space-y-6 overflow-y-auto pr-2 h-full custom-scrollbar">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-40 bg-white/50 animate-pulse rounded-2xl border border-gray-100" />
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 font-medium p-4">Error loading content</div>;
  }

  return (
    <div className="w-full space-y-6 pb-8">
      {blogs?.map((blog) => (
        <Card
          key={blog.id}
          className={cn(
            "group cursor-pointer transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 overflow-hidden",
            "bg-white rounded-2xl border-2",
            selectedBlogId === blog.id ? "border-primary" : "border-transparent"
          )}
          onClick={() => onSelectBlog(blog.id)}
        >
          <div className="flex flex-col sm:flex-row h-full">
            {/* Image Thumbnail for list items - purely decorative if screen is small, or could be used */}
            <div className="hidden sm:block w-32 shrink-0 overflow-hidden relative">
              <img
                src={blog.coverImage}
                alt=""
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
            </div>

            <CardHeader className="p-5 flex-1 flex flex-col justify-center">
              <div className="flex gap-2 mb-2 flex-wrap">
                {blog.category.slice(0, 2).map((cat) => (
                  <span
                    key={cat}
                    className="text-[10px] font-bold tracking-widest uppercase text-primary"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <CardTitle className="text-lg font-bold text-slate-900 leading-tight group-hover:text-primary transition-colors">
                {blog.title}
              </CardTitle>
              <CardDescription className="line-clamp-2 mt-2 text-slate-500 text-sm font-medium">
                {blog.description}
              </CardDescription>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400 font-semibold uppercase tracking-wide">
                <span>By CA Monk Team</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <span>{new Date(blog.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
              </div>
            </CardHeader>
          </div>
        </Card>
      ))}
    </div>
  );
};
