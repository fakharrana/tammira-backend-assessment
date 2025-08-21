import mongoose from "mongoose";
import User from "./user.js";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    sub_title: { type: String },
    content: { type: String },
    slug: { type: String, unique: true },
    tags: [{ type: String }],
    created_date: { type: Date, default: Date.now },
    modified_date: { type: Date, default: Date.now },
    author: { type: mongoose.Schema.Types.ObjectId, ref: User, required: true },
  },
  {
    toJSON: {
      transform: (doc, ret) => {
        delete ret.__v;
        delete ret.author.created_date;
        delete ret.author.modified_date;
        delete ret.author.__v;
        return ret;
      },
    },
  }
);

const Blog = mongoose.model("Blog", blogSchema);
export default Blog;
