import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../models/user.model';
import { Message } from '../models/message.model';
import { Conversation } from '../models/conversation.model';

const DATA_DIR = path.join(__dirname, '../../data');

export class Database {
    private static instance: Database;
    private usersFile = path.join(DATA_DIR, 'users.json');
    private messagesFile = path.join(DATA_DIR, 'messages.json');
    private conversationsFile = path.join(DATA_DIR, 'conversations.json');

    private constructor() {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        if (!fs.existsSync(this.usersFile)) fs.writeFileSync(this.usersFile, '[]');
        if (!fs.existsSync(this.messagesFile)) fs.writeFileSync(this.messagesFile, '[]');
        if (!fs.existsSync(this.conversationsFile)) fs.writeFileSync(this.conversationsFile, '[]');
    }

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    private readJson<T>(filePath: string): T[] {
        const data = fs.readFileSync(filePath, 'utf-8');
        try {
            return JSON.parse(data);
        } catch (e) {
            return [];
        }
    }

    private writeJson<T>(filePath: string, data: T[]): void {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    }

    // Users
    public getUsers(): User[] {
        return this.readJson<User>(this.usersFile);
    }

    public findUserByEmail(email: string): User | undefined {
        return this.getUsers().find(u => u.email === email);
    }
    
    public findUserByName(name: string): User | undefined {
        return this.getUsers().find(u => u.name === name);
    }

    public createUser(user: Omit<User, '_id'>): User {
        const users = this.getUsers();
        const newUser = { ...user, _id: uuidv4() };
        users.push(newUser);
        this.writeJson(this.usersFile, users);
        return newUser;
    }

    // Messages
    public getMessages(): Message[] {
        return this.readJson<Message>(this.messagesFile);
    }

    public getMessagesByConversation(convId: string): Message[] {
        return this.getMessages().filter(m => m.conv_id === convId);
    }

    public async createMessage(message: Omit<Message, '_id'>): Promise<Message> {
        const messages = this.getMessages();
        const newMessage = { ...message, _id: uuidv4() };
        messages.push(newMessage);
        this.writeJson(this.messagesFile, messages);
        return newMessage;
    }

    // Conversations
    public getConversations(): Conversation[] {
        return this.readJson<Conversation>(this.conversationsFile);
    }

    public async createConversation(conversation: Omit<Conversation, '_id'>): Promise<Conversation> {
        const conversations = this.getConversations();
        const newConv = { ...conversation, _id: uuidv4() };
        conversations.push(newConv);
        this.writeJson(this.conversationsFile, conversations);
        return newConv;
    }

    public updateConversationLastMessage(convId: string, lastMessage: string): void {
        const conversations = this.getConversations();
        const conv = conversations.find(c => c._id === convId);
        if (conv) {
            conv.lastMessage = lastMessage;
            this.writeJson(this.conversationsFile, conversations);
        }
    }

    public searchUsers(query: string): User[] {
        const users = this.getUsers();
        if (!query) return users;
        const regex = new RegExp(query, 'i');
        return users.filter(u => regex.test(u.name));
    }
}
