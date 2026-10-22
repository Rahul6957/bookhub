const categoryRepository = require("../repositories/categoryRepository");

class CategoryService {

    // Get all categories
    async getAllCategories() {
        return await categoryRepository.getAllCategories();
    }

    // Get category by ID
    async getCategoryById(categoryId) {
        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            const error = new Error("Invalid category ID");
            error.statusCode = 400;
            throw error;
        }

        const category = await categoryRepository.getCategoryById(categoryId);

        if (!category) {
            const error = new Error("Category not found");
            error.statusCode = 404;
            throw error;
        }

        return category;
    }

    // Create category
    async createCategory(categoryData) {
        const { category_name, description } = categoryData;

        if (!category_name || !category_name.trim()) {
            const error = new Error("Category name is required");
            error.statusCode = 400;
            throw error;
        }

        return await categoryRepository.createCategory({
            category_name: category_name.trim(),
            description: description?.trim() || null
        });
    }

    // Update category
    async updateCategory(categoryId, categoryData) {
        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            const error = new Error("Invalid category ID");
            error.statusCode = 400;
            throw error;
        }

        const { category_name, description } = categoryData;

        if (!category_name || !category_name.trim()) {
            const error = new Error("Category name is required");
            error.statusCode = 400;
            throw error;
        }

        const category = await categoryRepository.updateCategory(
            categoryId,
            {
                category_name: category_name.trim(),
                description: description?.trim() || null
            }
        );

        if (!category) {
            const error = new Error("Category not found");
            error.statusCode = 404;
            throw error;
        }

        return category;
    }

    // Delete category
    async deleteCategory(categoryId) {
        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            const error = new Error("Invalid category ID");
            error.statusCode = 400;
            throw error;
        }

        const deleted = await categoryRepository.deleteCategory(categoryId);

        if (!deleted) {
            const error = new Error("Category not found");
            error.statusCode = 404;
            throw error;
        }

        return true;
    }
}

module.exports = new CategoryService();