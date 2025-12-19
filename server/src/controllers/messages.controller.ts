
import { Request, Response } from 'express';
import { Database } from '../db/Database';

const db = Database.getInstance();

export const addNewMessage = async (req: Request, res: Response) => {
    const messagePayload = req.body;
    try {
        const message = await db.createMessage(messagePayload);
        res.status(201).send(message);
    } catch (err) {
        res.status(500).send(err);
    }
};

export const syncMessages = async (req: Request, res: Response) => {
    const conv_id = req.query.conv_id as string;
    if (!conv_id) {
        res.status(400).send("conv_id is required");
        return;
    }
    const data = db.getMessagesByConversation(conv_id);
    res.status(200).send(data);
}
