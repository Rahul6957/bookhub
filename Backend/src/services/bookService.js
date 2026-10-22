const bookRepository = require("../repositories/bookRepository");

class BookService {

    async getAllBooks() {
        return await bookRepository.getAllBooks();
    }

    async getBookById(bookId) {
        if (!Number.isInteger(bookId) || bookId <= 0) {
            const error = new Error("Invalid book ID");
            error.statusCode = 400;
            throw error;
        }

        const book = await bookRepository.getBookById(bookId);

        if (!book) {
            const error = new Error("Book not found");
            error.statusCode = 404;
            throw error;
        }

        return book;
    }
    async createBook(bookData) {
    const {
        category_id,
        title,
        author,
        price,
        stock
    } = bookData;

    if (
        !category_id ||
        !title?.trim() ||
        !author?.trim() ||
        price === undefined ||
        stock === undefined
    ) {
        const error = new Error(
            "Category, title, author, price and stock are required"
        );
        error.statusCode = 400;
        throw error;
    }

    if (
        !Number.isInteger(Number(category_id)) ||
        Number(category_id) <= 0
    ) {
        const error = new Error("Invalid category ID");
        error.statusCode = 400;
        throw error;
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
        const error = new Error("Price must be a valid non-negative number");
        error.statusCode = 400;
        throw error;
    }

    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
        const error = new Error("Stock must be a non-negative integer");
        error.statusCode = 400;
        throw error;
    }

    return await bookRepository.createBook({
        ...bookData,
        category_id: Number(category_id),
        price: Number(price),
        stock: Number(stock)
    });
}
async updateBook(bookId, bookData) {
    if (!Number.isInteger(bookId) || bookId <= 0) {
        const error = new Error("Invalid book ID");
        error.statusCode = 400;
        throw error;
    }

    const {
        category_id,
        title,
        author,
        price,
        stock
    } = bookData;

    if (
        !category_id ||
        !title?.trim() ||
        !author?.trim() ||
        price === undefined ||
        stock === undefined
    ) {
        const error = new Error(
            "Category, title, author, price and stock are required"
        );
        error.statusCode = 400;
        throw error;
    }

    if (!Number.isInteger(Number(category_id)) || Number(category_id) <= 0) {
        const error = new Error("Invalid category ID");
        error.statusCode = 400;
        throw error;
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
        const error = new Error("Invalid price");
        error.statusCode = 400;
        throw error;
    }

    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
        const error = new Error("Invalid stock");
        error.statusCode = 400;
        throw error;
    }

    const book = await bookRepository.updateBook(bookId, {
        ...bookData,
        category_id: Number(category_id),
        price: Number(price),
        stock: Number(stock)
    });

    if (!book) {
        const error = new Error("Book not found");
        error.statusCode = 404;
        throw error;
    }

    return book;
}
async deleteBook(bookId) {
    if (!Number.isInteger(bookId) || bookId <= 0) {
        const error = new Error("Invalid book ID");
        error.statusCode = 400;
        throw error;
    }

    const deleted = await bookRepository.deleteBook(bookId);

    if (!deleted) {
        const error = new Error("Book not found or already deleted");
        error.statusCode = 404;
        throw error;
    }

    return true;
}
}

module.exports = new BookService();