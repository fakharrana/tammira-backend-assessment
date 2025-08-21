import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import Blog from "../models/blog.js";
import User from "../models/user.js";
import envConfig from "../config/environment.js";

const seedDB = async () => {
  try {
    await mongoose.connect(envConfig.mongoUrl);
    console.log("Successfully connected to the database");

    // Clear old data
    await Blog.deleteMany();
    await User.deleteMany();

    // Generate 10 unique users
    const users = [];
    for (let i = 0; i < 10; i++) {
      const user = new User({
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        bio: faker.person.jobTitle(),
        profile_pic_url: faker.image.avatar(),
      });
      users.push(user);
    }
    await User.insertMany(users);

    // Predefined tags pool
    const tagsPool = [
      "javascript",
      "typescript",
      "react",
      "react-native",
      "vue",
      "angular",
      "nodejs",
      "express",
      "nestjs",
      "mongodb",
      "postgresql",
      "mysql",
      "redis",
    ];

    // Generate 100 unique blogs
    const blogs = [];
    for (let i = 0; i < 100; i++) {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const tags = faker.helpers.arrayElements(tagsPool, 2);
      const title = `${faker.lorem.sentence({ min: 3, max: 3 })} | ${tags}`;
      blogs.push({
        title,
        sub_title: faker.lorem.sentence({ min: 6, max: 12 }),
        content: faker.lorem.paragraphs({ min: 3, max: 7 }),
        slug: faker.helpers.slugify(title.toLowerCase()) + `-${i}`,
        tags,
        author: randomUser._id,
      });
    }

    await Blog.insertMany(blogs);

    console.log("Database seeded successfully with 100 unique blogs");
    await mongoose.disconnect();
  } catch (error) {
    console.error("Failed to seed database:", error.message);
    await mongoose.disconnect();
  }
};

seedDB();
