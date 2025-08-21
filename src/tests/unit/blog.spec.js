import { getBlogs, updateBlog, getAllTags } from "../../controllers/blog.js";
import Blog from "../../models/blog.js";
import { generateMockBlog, generateDatabaseId } from "../mocks/blog.js";

jest.mock("../../models/blog.js");

describe("Blog Controllers Unit Tests", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("getBlogs", () => {
    it("should return paginated blogs", async () => {
      const mockBlogs = Array.from({ length: 3 }, generateMockBlog);

      Blog.find.mockReturnValue({
        populate: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockResolvedValue(mockBlogs),
      });
      Blog.countDocuments.mockResolvedValue(mockBlogs.length);

      const req = { query: { page: "1", limit: "10" } };
      const json = jest.fn();
      const res = { json };

      await getBlogs(req, res);

      expect(Blog.find).toHaveBeenCalledWith({});
      expect(json).toHaveBeenCalledWith({
        total: mockBlogs.length,
        page: 1,
        limit: 10,
        blogs: mockBlogs,
      });
    });

    it("should apply tag filter if provided", async () => {
      const mockBlogs = Array.from({ length: 2 }, generateMockBlog);

      Blog.find.mockReturnValue({
        populate: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockResolvedValue(mockBlogs),
      });
      Blog.countDocuments.mockResolvedValue(mockBlogs.length);

      const req = { query: { tags: "react" } };
      const json = jest.fn();
      const res = { json };

      await getBlogs(req, res);

      expect(Blog.find).toHaveBeenCalledWith({ tags: { $in: ["react"] } });
      expect(json).toHaveBeenCalledWith({
        total: mockBlogs.length,
        page: 1,
        limit: 10,
        blogs: mockBlogs,
      });
    });
  });

  describe("updateBlog", () => {
    it("should return updated blog if found", async () => {
      const updatedBlog = generateMockBlog();

      Blog.findByIdAndUpdate.mockReturnValue({
        populate: jest.fn().mockResolvedValue(updatedBlog),
      });

      const req = {
        params: { id: updatedBlog._id },
        body: { title: updatedBlog.title },
      };
      const json = jest.fn();
      const res = { json, status: jest.fn().mockReturnThis() };

      await updateBlog(req, res);

      expect(Blog.findByIdAndUpdate).toHaveBeenCalledWith(
        updatedBlog._id,
        expect.objectContaining({ title: updatedBlog.title }),
        { new: true, runValidators: true }
      );
      expect(json).toHaveBeenCalledWith(updatedBlog);
    });

    it("should return 404 if blog not found", async () => {
      Blog.findByIdAndUpdate.mockReturnValue({
        populate: jest.fn().mockResolvedValue(null),
      });

      const req = {
        params: { id: generateDatabaseId() },
        body: {},
      };
      const json = jest.fn();
      const res = { json, status: jest.fn().mockReturnThis() };

      await updateBlog(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(json).toHaveBeenCalledWith({ message: "Blog not found" });
    });
  });

  describe("getAllTags", () => {
    it("should return distinct tags", async () => {
      const mockTags = ["js", "react", "node"];
      Blog.distinct.mockResolvedValue(mockTags);

      const req = {};
      const json = jest.fn();
      const res = { json };

      await getAllTags(req, res);

      expect(Blog.distinct).toHaveBeenCalledWith("tags");
      expect(json).toHaveBeenCalledWith(mockTags);
    });
  });
});
