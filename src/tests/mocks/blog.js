import { faker } from "@faker-js/faker";

export const generateDatabaseId = () => faker.database.mongodbObjectId();

export const generateMockBlog = () => ({
  _id: generateDatabaseId(),
  title: faker.lorem.sentence(),
  sub_title: faker.lorem.sentence(),
  content: faker.lorem.paragraphs(2),
  tags: faker.helpers.arrayElements(
    ["js", "react", "node", "vue", "angular"],
    2
  ),
  author: {
    _id: generateDatabaseId(),
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    bio: faker.person.jobTitle(),
    profile_pic_url: faker.image.avatar(),
  },
});
