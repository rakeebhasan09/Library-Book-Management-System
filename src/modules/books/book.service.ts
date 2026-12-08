const createNewBook = async (payload: any) => {
    console.log("Creating new book with data:", payload);
    return { message: "Book created successfully" };
};

export const bookService = { createNewBook };
