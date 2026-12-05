import { RequestHandler } from "express";

const createNewBook: RequestHandler = async (req, res) => {
    console.log("Body data from controller", req.body);
};

export const bookController = { createNewBook };
