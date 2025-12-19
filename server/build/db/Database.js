"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Database = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const uuid_1 = require("uuid");
const DATA_DIR = path_1.default.join(__dirname, '../../data');
class Database {
    constructor() {
        this.usersFile = path_1.default.join(DATA_DIR, 'users.json');
        this.messagesFile = path_1.default.join(DATA_DIR, 'messages.json');
        this.conversationsFile = path_1.default.join(DATA_DIR, 'conversations.json');
        if (!fs_1.default.existsSync(DATA_DIR)) {
            fs_1.default.mkdirSync(DATA_DIR, { recursive: true });
        }
        if (!fs_1.default.existsSync(this.usersFile))
            fs_1.default.writeFileSync(this.usersFile, '[]');
        if (!fs_1.default.existsSync(this.messagesFile))
            fs_1.default.writeFileSync(this.messagesFile, '[]');
        if (!fs_1.default.existsSync(this.conversationsFile))
            fs_1.default.writeFileSync(this.conversationsFile, '[]');
    }
    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }
    readJson(filePath) {
        const data = fs_1.default.readFileSync(filePath, 'utf-8');
        try {
            return JSON.parse(data);
        }
        catch (e) {
            return [];
        }
    }
    writeJson(filePath, data) {
        fs_1.default.writeFileSync(filePath, JSON.stringify(data, null, 2));
    }
    // Users
    getUsers() {
        return this.readJson(this.usersFile);
    }
    findUserByEmail(email) {
        return this.getUsers().find(u => u.email === email);
    }
    findUserByName(name) {
        return this.getUsers().find(u => u.name === name);
    }
    createUser(user) {
        const users = this.getUsers();
        const newUser = Object.assign(Object.assign({}, user), { _id: (0, uuid_1.v4)() });
        users.push(newUser);
        this.writeJson(this.usersFile, users);
        return newUser;
    }
    // Messages
    getMessages() {
        return this.readJson(this.messagesFile);
    }
    getMessagesByConversation(convId) {
        return this.getMessages().filter(m => m.conv_id === convId);
    }
    createMessage(message) {
        return __awaiter(this, void 0, void 0, function* () {
            const messages = this.getMessages();
            const newMessage = Object.assign(Object.assign({}, message), { _id: (0, uuid_1.v4)() });
            messages.push(newMessage);
            this.writeJson(this.messagesFile, messages);
            return newMessage;
        });
    }
    // Conversations
    getConversations() {
        return this.readJson(this.conversationsFile);
    }
    createConversation(conversation) {
        return __awaiter(this, void 0, void 0, function* () {
            const conversations = this.getConversations();
            const newConv = Object.assign(Object.assign({}, conversation), { _id: (0, uuid_1.v4)() });
            conversations.push(newConv);
            this.writeJson(this.conversationsFile, conversations);
            return newConv;
        });
    }
    updateConversationLastMessage(convId, lastMessage) {
        const conversations = this.getConversations();
        const conv = conversations.find(c => c._id === convId);
        if (conv) {
            conv.lastMessage = lastMessage;
            this.writeJson(this.conversationsFile, conversations);
        }
    }
    searchUsers(query) {
        const users = this.getUsers();
        if (!query)
            return users;
        const regex = new RegExp(query, 'i');
        return users.filter(u => regex.test(u.name));
    }
}
exports.Database = Database;
