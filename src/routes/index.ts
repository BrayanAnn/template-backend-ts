import { Router } from 'express';
import AuthController from '../controllers/AuthController';
import auth from '../middleware/auth';
import User from '../models/User';


const routes = Router();


routes.get('/', (req, res) => res.json({ ok: true }));


routes.post('/register', AuthController.register);
routes.post('/login', AuthController.login);


routes.get('/profile', auth, async (req, res) => {
    const userId = (req as any).userId;
    const user = await User.findByPk(userId, { attributes: ['id', 'name', 'email'] });
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
    return res.json(user);
});


export default routes;