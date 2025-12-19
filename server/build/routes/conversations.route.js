"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const conversations_controller_1 = require("../controllers/conversations.controller");
const router = express_1.default.Router();
router.post('/new', conversations_controller_1.addNewConversation); // (This is actually /auth POST route)
router.get('/sync', conversations_controller_1.syncConversations);
exports.default = router;
