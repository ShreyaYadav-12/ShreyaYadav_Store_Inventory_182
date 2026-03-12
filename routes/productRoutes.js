const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  filterByCategory
} = require("../controllers/productController");

router.post("/products", addProduct);
router.get("/products", getProducts);

/* SPECIAL ROUTES FIRST */
router.get("/products/search", searchProducts);
router.get("/products/category", filterByCategory);

/* ID ROUTES LAST */
router.get("/products/:id", getProductById);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

module.exports = router;