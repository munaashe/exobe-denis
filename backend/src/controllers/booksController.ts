import { Request, Response } from 'express';
import { validateBookInput } from '../utils/validate-book';

let books: any[] = [];

export const getBooks = (req: Request, res: Response) => {
  res.json(books);
};

export const addBook = (req: Request, res: Response) => {
  const book = req.body;
  const error = validateBookInput(book);
  if (error) {
    return res.status(400).json({ error });
  }
  books.push(book);
  res.status(201).json(book);
};
