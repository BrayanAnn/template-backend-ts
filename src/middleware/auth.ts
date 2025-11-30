import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';


const JWT_SECRET = process.env.JWT_SECRET || 'troque_para_uma_chave_secreta';


export default function auth(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'Token não fornecido' });


    const parts = authHeader.split(' ');
    if (parts.length !== 2) return res.status(401).json({ error: 'Token inválido' });


    const [scheme, token] = parts;
    if (!/^Bearer$/i.test(scheme)) return res.status(401).json({ error: 'Token mal formatado' });


    try {
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number; email: string };
        // anexar userId na request (tipagem simplificada)
        (req as any).userId = decoded.id;
        return next();
    } catch (err) {
        return res.status(401).json({ error: 'Token inválido' });
    }
}