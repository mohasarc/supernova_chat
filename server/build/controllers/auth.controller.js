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
exports.authenticateUser = void 0;
const Database_1 = require("../db/Database");
const db = Database_1.Database.getInstance();
const authenticateUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name } = req.body;
    if (!name) {
        res.status(400).json({ error: 'Name is required' });
        return;
    }
    let user = db.findUserByName(name);
    if (!user) {
        user = db.createUser({
            name: name,
            email: `${name}@local.com`,
            avatar: `https://avatars.dicebear.com/api/initials/${name}.svg` // Generate avatar
        });
    }
    // Return a dummy token since we aren't using real auth
    res.json({ user, token: 'local-token-' + user._id });
});
exports.authenticateUser = authenticateUser;
