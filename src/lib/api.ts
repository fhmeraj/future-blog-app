import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000",
});

export interface Blog {
  id: string;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
}

export type NewBlog = Omit<Blog, "id" | "date">;

export const getBlogs = async (): Promise<Blog[]> => {
  const { data } = await api.get("/blogs");
  return data;
};

export const getBlogById = async (id: string): Promise<Blog> => {
  const { data } = await api.get(`/blogs/${id}`);
  return data;
};

export const createBlog = async (blog: NewBlog): Promise<Blog> => {
  const { data } = await api.post("/blogs", {
    ...blog,
    date: new Date().toISOString(),
  });
  return data;
};

export const deleteBlog = async (id: string): Promise<void> => {
  await api.delete(`/blogs/${id}`);
};
