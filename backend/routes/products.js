const router = require("express").Router();
const Product = require("../models/Product");
const auth = require("../middleware/auth");

// GET all
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ADD (Admin only)
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "ADMIN")
    return res.send("Access denied");

  const product = new Product(req.body);
  await product.save();
  res.send("Product added");
});

// DELETE (Admin only)
router.delete("/:id", auth, async (req, res) => {
  if (req.user.role !== "ADMIN")
    return res.send("Access denied");

  await Product.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;