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
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLatestMessage = exports.syncConversations = exports.addNewConversation = void 0;
const Database_1 = require("../db/Database");
const db = Database_1.Database.getInstance();
const addNewConversation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('creating new conv with :', req.body);
    const messagePayload = req.body;
    try {
        const conversation = yield db.createConversation(messagePayload);
        console.log('New record saved to DB');
        res.status(201).send(conversation);
    }
    catch (err) {
        console.log('failed to save to DB: ', err);
        res.status(500).send(err);
    }
});
exports.addNewConversation = addNewConversation;
const syncConversations = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user_id = req.query.user_id;
    console.log('looking for convs of userID: ', user_id);
    if (!user_id) {
        res.status(500).send();
        return;
    }
    const conversations = db.getConversations().filter(c => c.participants_ids && c.participants_ids.includes(user_id));
    console.log('convRetrieved: ', conversations);
    res.status(200).send(conversations);
});
exports.syncConversations = syncConversations;
const updateLatestMessage = (req, res) => {
    console.log('updating latest message');
    const { conv_id, message } = req.body;
    db.updateConversationLastMessage(conv_id, message);
    res.status(200).send();
};
exports.updateLatestMessage = updateLatestMessage;
