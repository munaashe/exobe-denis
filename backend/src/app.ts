import express from 'express';
import booksRouter from './routes/books.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT;

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Books API',
      version: '1.0.0',
      description: 'API documentation for Books service',
    },
  },
  apis: ['./src/routes/*.ts'],
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use(cors({ origin: process.env.BASE_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use('/books', booksRouter);
app.disable('etag');
//bypassing tsx error for now
app.use('/', swaggerUi.serve as any, swaggerUi.setup(swaggerSpec) as any);
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
