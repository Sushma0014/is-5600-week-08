const { Product } = require("../products");

describe("Product Model", () => {
  it("should create a product with provided fields", () => {
    const product = new Product({
      likes: 10,
      urls: {
        regular: "reg.jpg",
        small: "small.jpg",
        thumb: "thumb.jpg",
      },
      links: {
        self: "self.link",
        html: "html.link",
      },
      user: {
        id: "u1",
        first_name: "John",
        last_name: "Doe",
        portfolio_url: "",
        username: "john123",
      },
      tags: [{ title: "tag1" }]
    });

    expect(product.likes).toBe(10);
    expect(product.urls.small).toBe("small.jpg");
    expect(product.user.username).toBe("john123");
  });
});
afterAll(async () => {
  await new Promise(resolve => setTimeout(resolve, 100));
});
