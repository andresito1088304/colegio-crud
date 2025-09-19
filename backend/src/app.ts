import express from 'express';
import cors from 'cors';
import usuariosRoutes from './routes/usuariosRoutes';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/usuarios', usuariosRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
