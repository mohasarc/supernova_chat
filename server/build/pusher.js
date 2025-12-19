"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pusher = void 0;
const pusher_1 = __importDefault(require("pusher"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.pusher = new pusher_1.default({
    appId: '1319421',
    key: 'c46e65cf878ec00f5f7a',
    secret: '997eaeac9452c097424a',
    cluster: 'eu',
    useTLS: true
});
