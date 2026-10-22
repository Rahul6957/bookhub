const express = require("express");
const categoryController = require("../controllers/categoryController");

const router = express.Router();

router.get("/", (req, res) =>
    categoryController.getAllCategories(req, res)
);

router.get("/:id", (req, res) =>
    categoryController.getCategoryById(req, res)
);

router.post("/", (req, res) =>
    categoryController.createCategory(req, res)
);

router.put("/:id", (req, res) =>
    categoryController.updateCategory(req, res)
);

router.delete("/:id", (req, res) =>
    categoryController.deleteCategory(req, res)
);

module.exports = router;