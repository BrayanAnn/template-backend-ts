import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User';


const JWT_SECRET = process.env.JWT_SECRET || 'troque_para_uma_chave_secreta';


class AuthController {
    async register(req: Request, res: Response) {
        const { name, email, password } = req.body;
        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ error: 'Email já em uso' });


        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hash });


        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
        return res.status(201).json({ user: { id: user.id, name: user.name, email: user.email }, token });
    }


    async login(req: Request, res: Response) {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });


        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ error: 'Credenciais inválidas' });


        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
    }
}


export default new AuthController();