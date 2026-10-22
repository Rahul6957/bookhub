const categoryService = require("../services/categoryService");

class CategoryController {

    // GET all categories
    async getAllCategories(req, res) {
        try {
            const categories = await categoryService.getAllCategories();

            res.status(200).json({
                success: true,
                count: categories.length,
                data: categories
            });
        } catch (error) {
            console.error(error.message);

            res.status(500).json({
                success: false,
                message: "Failed to fetch categories"
            });
        }
    }

    // GET category by ID
    async getCategoryById(req, res) {
        try {
            const categoryId = Number(req.params.id);

            const category = await categoryService.getCategoryById(categoryId);

            res.status(200).json({
                success: true,
                data: category
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Failed to fetch category"
            });
        }
    }

    // POST create category
    async createCategory(req, res) {
        try {
            const category = await categoryService.createCategory(req.body);

            res.status(201).json({
                success: true,
                message: "Category created successfully",
                data: category
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Failed to create category"
            });
        }
    }

    // PUT update category
    async updateCategory(req, res) {
        try {
            const categoryId = Number(req.params.id);

            const category = await categoryService.updateCategory(
                categoryId,
                req.body
            );

            res.status(200).json({
                success: true,
                message: "Category updated successfully",
                data: category
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Failed to update category"
            });
        }
    }

    // DELETE category
    async deleteCategory(req, res) {
        try {
            const categoryId = Number(req.params.id);

            await categoryService.deleteCategory(categoryId);

            res.status(200).json({
                success: true,
                message: "Category deleted successfully"
            });
        } catch (error) {
            res.status(error.statusCode || 500).json({
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Failed to delete category"
            });
        }
    }
}

module.exports = new CategoryController();