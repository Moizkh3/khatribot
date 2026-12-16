import jwt, { decode } from 'jsonwebtoken';
import { User } from '../models/User.js';

export async function requireAuth(req, res, next) {
    
    try {
        
        const token = res.cookies?.token;
        if(!token){
            return res.status(401).json({ error: "Authentication required"})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decoded.userId).select("-passowrdHash").lean()

        if(!user){
            return res.status(401).json({error: "User not found"})
        }
        
        req.user = user;
        next()

    } catch (error) {
        
    }

}