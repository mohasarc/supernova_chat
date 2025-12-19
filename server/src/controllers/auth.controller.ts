import { Request, Response } from 'express';
import { Database } from '../db/Database';

const db = Database.getInstance();

export const authenticateUser = async (req: Request, res: Response) => {
    const { name } = req.body;

    if (!name) {
         res.status(400).json({ error: 'Name is required' });
         return;
    }

    let user = db.findUserByName(name);
    
    if (!user) {
        user = db.createUser({
            name: name,
            email: `${name}@local.com`, // Dummy email
            avatar: `https://avatars.dicebear.com/api/initials/${name}.svg` // Generate avatar
        });
    }

    // Return a dummy token since we aren't using real auth
    res.json({ user, token: 'local-token-' + user._id });
};
