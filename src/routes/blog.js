import express from "express";
import { validateUpdateBlog } from "../validators/blog.js";
import { getBlogs, updateBlog, getAllTags } from "../controllers/blog.js";

const router = express.Router();

router.get("/", getBlogs);
router.put("/:id", validateUpdateBlog, updateBlog);
router.get("/tags", getAllTags);

export default router;
