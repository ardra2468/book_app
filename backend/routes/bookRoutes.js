const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validateRequest = require('../middleware/validateRequest');
const Book = require('../models/Book');
const createError = require('http-errors');

// Validation rules
const bookValidationRules = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Title is required')
        .isLength({ max: 200 })
        .withMessage('Title cannot exceed 200 characters'),
    body('author')
        .trim()
        .notEmpty()
        .withMessage('Author is required')
        .isLength({ max: 100 })
        .withMessage('Author name cannot exceed 100 characters'),
    body('genre')
        .trim()
        .notEmpty()
        .withMessage('Genre is required'),
    body('price')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    body('stock')
        .isInt({ min: 0 })
        .withMessage('Stock must be a non-negative integer'),
    body('publishedYear')
        .optional()
        .isInt({ min: 1000, max: new Date().getFullYear() })
        .withMessage('Invalid published year')
];

// GET all books
router.get('/', async (req, res, next) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            data: books
        });
    } catch (err) {
        next(createError(500, 'Error retrieving books'));
    }
});

// POST a new book
router.post('/', bookValidationRules, validateRequest, async (req, res, next) => {
    try {
        const book = new Book(req.body);
        const newBook = await book.save();
        res.status(201).json({
            success: true,
            data: newBook
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            next(createError(400, err.message));
        } else {
            next(createError(500, 'Error creating book'));
        }
    }
});

// PUT update a book
router.put('/:id', bookValidationRules, validateRequest, async (req, res, next) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!book) {
            throw createError(404, 'Book not found');
        }
        res.json({
            success: true,
            data: book
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            next(createError(400, err.message));
        } else if (err.status === 404) {
            next(err);
        } else {
            next(createError(500, 'Error updating book'));
        }
    }
});

// DELETE a book
router.delete('/:id', async (req, res, next) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            throw createError(404, 'Book not found');
        }
        res.json({
            success: true,
            message: 'Book deleted successfully'
        });
    } catch (err) {
        if (err.status === 404) {
            next(err);
        } else {
            next(createError(500, 'Error deleting book'));
        }
    }
});

// GET book by ID
router.get('/:id', async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            throw createError(404, 'Book not found');
        }
        res.json({
            success: true,
            data: book
        });
    } catch (err) {
        if (err.status === 404) {
            next(err);
        } else {
            next(createError(500, 'Error retrieving book'));
        }
    }
});

module.exports = router;