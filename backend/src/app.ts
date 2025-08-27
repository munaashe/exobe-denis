import express from 'express';
import booksRouter from './routes/books.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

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

app.use(express.json());
app.use('/books', booksRouter);
//bypassing tsx error for now
app.use('/', swaggerUi.serve as any, swaggerUi.setup(swaggerSpec) as any);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
