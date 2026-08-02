const express = require("express");
const router = express.Router();
const { createProduct, getProducts, getProductById, updateProduct, deleteProduct } = require("../controllers/productController");
const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const multer = require('multer');
const validate = require("../middleware/validate");
const productSchema = require("../Validations/product.validation")
const upload = multer({dest:'uploads/'})

router.post("/",protect, admin, validate(productSchema), upload.single('image'), createProduct)
router.get("/",getProducts);
router.get("/:id",getProductById);
router.put("/:id",protect, admin, validate(productSchema), upload.single("image"), updateProduct);
router.delete("/:id",protect,admin, deleteProduct)

module.exports = router;
