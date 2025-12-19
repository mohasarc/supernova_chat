import { Request, Response } from 'express';
import { Database } from '../db/Database';

const db = Database.getInstance();

export const getContacts = async (req: Request, res: Response) => {
    const contactSearch = req.query.contact_name as string;
    
    let contacts = db.searchUsers(contactSearch);
    console.log('getting contacts, found data: ', contacts)

    res.json({ contacts });
};
