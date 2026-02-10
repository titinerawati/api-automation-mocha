const axios = require("axios");
const { expect } = require("chai");
const Ajv = require("ajv");

const ajv = new Ajv();

const getPostSchema = require("./schema/getPostSchema.json");
const createPostSchema = require("./schema/createPostSchema.json");

describe("API Automation JSONPlaceholder", () => {

  it("GET - Get post by ID", async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    expect(response.status).to.equal(200);

    const validate = ajv.compile(getPostSchema);
    const valid = validate(response.data);

    expect(valid).to.equal(true);
  });

  it("POST - Create new post", async () => {
    const payload = {
      title: "Automation Test",
      body: "Belajar API Automation pakai Mocha",
      userId: 1
    };

    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      payload
    );

    expect(response.status).to.equal(201);

    const validate = ajv.compile(createPostSchema);
    const valid = validate(response.data);

    expect(valid).to.equal(true);
  });

});
