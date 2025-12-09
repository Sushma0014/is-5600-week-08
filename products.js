// products.js
const cuid = require("cuid");
const db = require("./db");

// --- Product Schema ---
const Product = db.model("Product", {
  _id: { type: String, default: cuid },
  description: { type: String },
  alt_description: { type: String },
  likes: { type: Number, required: true },

  urls: {
    regular: { type: String, required: true },
    small: { type: String, required: true },
    thumb: { type: String, required: true },
  },

  links: {
    self: { type: String, required: true },
    html: { type: String, required: true },
  },

  user: {
    id: { type: String, required: true },
    first_name: { type: String, required: true },
    last_name: { type: String },
    portfolio_url: { type: String },
    username: { type: String, required: true },
  },

  tags: [
    {
      title: { type: String, required: true },
    },
  ],
});

// ------------------------------------------------
// LIST PRODUCTS
// ------------------------------------------------
async function list(options = {}) {
  const { offset = 0, limit = 25, tag } = options;

  // If tag is blank → return all products
  const query =
    tag && tag.trim() !== ""
      ? { tags: { $elemMatch: { title: tag } } }
      : {};

  const products = await Product.find(query)
    .sort({ _id: 1 })
    .skip(offset)
    .limit(limit);

  return products;
}

// ------------------------------------------------
// GET PRODUCT BY ID
// ------------------------------------------------
async function get(_id) {
  return await Product.findById(_id);
}

// ------------------------------------------------
// CREATE PRODUCT
// ------------------------------------------------
async function create(fields) {
  const product = await new Product(fields).save();
  return product;
}

// ------------------------------------------------
// EDIT PRODUCT
// ------------------------------------------------
async function edit(_id, change) {
  const product = await get(_id);
  Object.keys(change).forEach((key) => {
    product[key] = change[key];
  });
  await product.save();
  return product;
}

// ------------------------------------------------
// DELETE PRODUCT
// ------------------------------------------------
async function destroy(_id) {
  return await Product.deleteOne({ _id });
}

// ------------------------------------------------
// EXPORTS
// ------------------------------------------------
module.exports = {
  Product,
  list,
  create,
  edit,
  destroy,
  get,
};
