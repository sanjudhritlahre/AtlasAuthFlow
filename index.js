import 'dotenv/config';
import express from 'express';
import { connectMongoDB } from './db/connection.js';
import userRouter from './routes/users.routes.js';
import { authMiddleware } from './middlewares/auth.middleware.js';

const app = express();
const PORT = process.env.PORT ?? 8000;

connectMongoDB(process.env.DATABASE_URL).then(() => {
    console.log(`MongoDB Connected!`);
});

app.use(express.json());
app.use(authMiddleware);
app.use('/user', userRouter);

app.listen(PORT, () => {
    console.log(`Server is running at PORT: ${PORT}...`)
});