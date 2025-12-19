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
exports.syncMessages = exports.addNewMessage = void 0;
const Database_1 = require("../db/Database");
const db = Database_1.Database.getInstance();
const addNewMessage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const messagePayload = req.body;
    try {
        const message = yield db.createMessage(messagePayload);
        res.status(201).send(message);
    }
    catch (err) {
        res.status(500).send(err);
    }
});
exports.addNewMessage = addNewMessage;
const syncMessages = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const conv_id = req.query.conv_id;
    if (!conv_id) {
        res.status(400).send("conv_id is required");
        return;
    }
    const data = db.getMessagesByConversation(conv_id);
    res.status(200).send(data);
});
exports.syncMessages = syncMessages;
