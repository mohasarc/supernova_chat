"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const messages_controller_1 = require("../controllers/messages.controller");
const conversations_controller_1 = require("../controllers/conversations.controller");
const router = express_1.default.Router();
router.post('/new', (req, res) => {
    (0, conversations_controller_1.updateLatestMessage)(req, res);
    (0, messages_controller_1.addNewMessage)(req, res);
}); // (This is actually /auth POST route)
router.get('/sync', messages_controller_1.syncMessages);
exports.default = router;
