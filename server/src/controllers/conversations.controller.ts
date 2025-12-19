
import { Request, Response } from 'express';
import { Database } from '../db/Database';

const db = Database.getInstance();

export const addNewConversation = async (req: Request, res: Response) => {
    console.log('creating new conv with :', req.body);
    const messagePayload = req.body;
    try {
        const conversation = await db.createConversation(messagePayload);
        console.log('New record saved to DB');
        res.status(201).send(conversation);
    } catch (err) {
        console.log('failed to save to DB: ', err);
        res.status(500).send(err);
    }
};

export const syncConversations = async (req: Request, res: Response) => {
    const user_id = req.query.user_id as string;
    console.log('looking for convs of userID: ', user_id);
    if (!user_id) {
        res.status(500).send();
        return;
    }

    const conversations = db.getConversations().filter(c => 
        c.participants_ids && c.participants_ids.includes(user_id)
    );
    
    console.log('convRetrieved: ', conversations);
    res.status(200).send(conversations);
}

export const updateLatestMessage = (req: Request, res: Response) => {
    console.log('updating latest message');
    const {conv_id, message} = req.body;
    db.updateConversationLastMessage(conv_id, message);
    res.status(200).send();
}