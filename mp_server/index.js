import express from 'express';
import { connectDB } from './utils/db.js';
import userrouts from './routes/userrouter.js';
import cors from 'cors';
import requestRoutes from './routes/requestRoutes.js';

const app = express();
app.use(express.json());
app.use(cors())

const PORT = 5000;

app.use('/user',userrouts);
app.use('/request',requestRoutes);

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})