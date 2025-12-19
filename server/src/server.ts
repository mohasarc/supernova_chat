import express from 'express';
import authRoutes from './routes/auth.route';
import messageRoutes from './routes/messages.route';
import contactsRoutes from './routes/contacts.route';
import conversationRoutes from './routes/conversations.route';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

/*
* App Config
*/
const app = express();
const PORT = 3002 || process.env.PORT;

/*
* Middleware
*/
app.use(express.json());
app.use(cors());

app.use('/auth', authRoutes);
app.use('/api/v1/messages', messageRoutes);
app.use('/api/v1/contacts', contactsRoutes);
app.use('/api/v1/conversations', conversationRoutes);

/*
* End points 
*/
app.get('/', (req, res) => {
    res.status(200).send('hello world');
});

/*
* Start server
*/
app.listen(PORT, () => {
    console.log('Server started and listening to port: ', PORT);
})