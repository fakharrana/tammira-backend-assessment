import Blog from "../models/blog.js";

export const getBlogs = async (req, res) => {
  const { page = 1, limit = 10, tags } = req.query;

  const filter = {};

  if (tags) {
    filter.tags = { $in: tags.split(",") };
  }

  const blogs = await Blog.find(filter)
    .populate("author")
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const count = await Blog.countDocuments(filter);

  res.json({
    total: count,
    page: parseInt(page),
    limit: parseInt(limit),
    blogs,
  });
};

export const updateBlog = async (req, res) => {
  const { id } = req.params;

  const updated = await Blog.findByIdAndUpdate(
    id,
    {
      ...req.body,
      modified_date: new Date(),
    },
    { new: true, runValidators: true }
  ).populate("author");

  if (!updated) {
    return res.status(404).json({ message: "Blog not found" });
  }

  res.json(updated);
};

export const getAllTags = async (req, res) => {
  const tags = await Blog.distinct("tags");
  res.json(tags);
};
