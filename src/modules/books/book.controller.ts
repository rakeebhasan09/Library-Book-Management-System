import { RequestHandler } from "express";
import { bookService } from "./book.service";

const createNewBook: RequestHandler = async (req, res) => {
    try {
        const result = await bookService.createNewBook(req.body);
    } catch (error) {
        res.status(500).json({ message: "Error creating new book" });
    }
};

export const bookController = { createNewBook };
