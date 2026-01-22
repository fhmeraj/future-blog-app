import Blog from '../models/Blog.js';

// @desc    Get all blogs
// @route   GET /blogs
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ date: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get single blog
// @route   GET /blogs/:id
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Create a new blog
// @route   POST /blogs
export const createBlog = async (req, res) => {
  const blog = new Blog({
    title: req.body.title,
    category: req.body.category,
    description: req.body.description,
    date: req.body.date || new Date(),
    coverImage: req.body.coverImage,
    content: req.body.content
  });

  try {
    const newBlog = await blog.save();
    res.status(201).json(newBlog);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Delete a blog
// @route   DELETE /blogs/:id
export const deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) return res.status(404).json({ message: 'Blog not found' });
        res.json({ message: 'Blog deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
