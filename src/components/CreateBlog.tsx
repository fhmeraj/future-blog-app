import { useState } from "react";
import { useCreateBlog } from "../hooks/useBlogs";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { ArrowLeft } from "lucide-react";

export const CreateBlog = () => {
  const navigate = useNavigate();
  const createBlogMutation = useCreateBlog();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    coverImage: "",
    content: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBlogMutation.mutate(
      {
        ...formData,
        category: formData.category.split(",").map((c) => c.trim().toUpperCase()),
      },
      {
        onSuccess: () => {
          navigate("/");
        },
      }
    );
  };

  return (
    <div className="container mx-auto max-w-3xl p-6 min-h-screen flex flex-col justify-center">
      <Button
        variant="ghost"
        onClick={() => navigate("/")}
        className="self-start mb-8 pl-0 hover:pl-2 transition-all text-slate-500 hover:text-primary"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Blogs
      </Button>

      <Card className="border-0 shadow-xl shadow-slate-200/50 bg-white rounded-3xl overflow-hidden">
        <div className="h-2 bg-primary w-full" />
        <CardHeader className="p-8 pb-2">
          <CardTitle className="text-3xl font-extrabold text-slate-800">New Article</CardTitle>
          <CardDescription className="text-lg text-slate-500">Share your latest insights with the Future community.</CardDescription>
        </CardHeader>
        <CardContent className="p-8 pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-bold uppercase tracking-wide text-slate-500">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Enter a catchy title..."
                required
                value={formData.title}
                onChange={handleChange}
                className="text-lg font-semibold py-6 bg-slate-50 border-transparent focus:bg-white focus:border-primary/20 transition-all placeholder:font-normal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="category" className="text-sm font-bold uppercase tracking-wide text-slate-500">Category</Label>
                <Input
                  id="category"
                  name="category"
                  placeholder="e.g. PRODUCT, WRITING"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="bg-slate-50 border-transparent focus:bg-white focus:border-primary/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="coverImage" className="text-sm font-bold uppercase tracking-wide text-slate-500">Cover Image URL</Label>
                <Input
                  id="coverImage"
                  name="coverImage"
                  placeholder="https://..."
                  required
                  value={formData.coverImage}
                  onChange={handleChange}
                  className="bg-slate-50 border-transparent focus:bg-white focus:border-primary/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-bold uppercase tracking-wide text-slate-500">Short Summary</Label>
              <Input
                id="description"
                name="description"
                placeholder="What is this article about?"
                required
                value={formData.description}
                onChange={handleChange}
                className="bg-slate-50 border-transparent focus:bg-white focus:border-primary/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content" className="text-sm font-bold uppercase tracking-wide text-slate-500">Content</Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Start writing your masterpiece..."
                required
                className="min-h-[300px] text-base leading-relaxed bg-slate-50 border-transparent focus:bg-white focus:border-primary/20 p-4"
                value={formData.content}
                onChange={handleChange}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 text-lg rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.01] transition-all"
              disabled={createBlogMutation.isPending}
            >
              {createBlogMutation.isPending ? "Publishing..." : "Publish Article"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
