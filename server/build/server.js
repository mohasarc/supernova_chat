"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_route_1 = __importDefault(require("./routes/auth.route"));
const messages_route_1 = __importDefault(require("./routes/messages.route"));
const contacts_route_1 = __importDefault(require("./routes/contacts.route"));
const conversations_route_1 = __importDefault(require("./routes/conversations.route"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
dotenv_1.default.config();
/*
* App Config
*/
const app = (0, express_1.default)();
const PORT = 3002 || process.env.PORT;
/*
* Middleware
*/
app.use(express_1.default.json());
app.use((0, cors_1.default)());
app.use('/auth', auth_route_1.default);
app.use('/api/v1/messages', messages_route_1.default);
app.use('/api/v1/contacts', contacts_route_1.default);
app.use('/api/v1/conversations', conversations_route_1.default);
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
});
