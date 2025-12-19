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
exports.getContacts = void 0;
const Database_1 = require("../db/Database");
const db = Database_1.Database.getInstance();
const getContacts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const contactSearch = req.query.contact_name;
    let contacts = db.searchUsers(contactSearch);
    console.log('getting contacts, found data: ', contacts);
    res.json({ contacts });
});
exports.getContacts = getContacts;
