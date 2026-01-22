import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: [String],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  coverImage: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  }
});

// Helper to transform _id to id
blogSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  },
});

const Blog = mongoose.model('Blog', blogSchema);

export default Blog;
