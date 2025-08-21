import Joi from "joi";

const updateBlogSchema = Joi.object({
  title: Joi.string(),
  sub_title: Joi.string(),
  content: Joi.string(),
  slug: Joi.string(),
  tags: Joi.array().items(Joi.string()),
});

export const validateUpdateBlog = (req, res, next) => {
  const { error } = updateBlogSchema.validate(req.body, { abortEarly: false });

  if (error) {
    return res
      .status(400)
      .json({ errors: error.details.map((d) => d.message) });
  }

  next();
};
