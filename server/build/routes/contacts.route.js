"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const contacts_controller_1 = require("../controllers/contacts.controller");
const router = express_1.default.Router();
router.get('/get', contacts_controller_1.getContacts); // (This is actually /auth POST route)
exports.default = router;
