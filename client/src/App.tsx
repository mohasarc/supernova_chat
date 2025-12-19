import { useEffect, useState } from 'react';
import React from 'react';
import './App.css';
import Chat from './components/Chat';
import Sidebar from './components/sidebar/Sidebar';
import Login from "./components/Login";
import { StateManager } from './utils/StateManager';
import { Actions } from './utils/consts';
import axios from './axios';

export interface Message {
    message: string,
    timestamp: string,
    sender_id: string,
    sender_name: string,
    conv_id: string,
}

export interface User {
    _id: string;
    name: string;
    email: string;
    avatar: string;
}

export interface Conversation {
    _id: string,
    convTitle: string,
    participants_ids: string[],
    lastMessage: string,
    convAvatar: string,
}

function App() {
    const [loggedIn, setLoggedIn] = useState<boolean>(false);
    const [convId, setConvId] = useState<string>(StateManager.getInstance().getState(Actions.selectedConv) || '')
    const [user, setUser] = useState<User>(StateManager.getInstance().getState(Actions.authUser) || {});

    useEffect(() => {
        const unsubLogin = StateManager.getInstance().subscribe(Actions.loggedIn, () => {
            setLoggedIn(StateManager.getInstance().getState(Actions.loggedIn));
        });
        
        const unsubConv = StateManager.getInstance().subscribe(Actions.selectedConv, () => {
            const newConvId = StateManager.getInstance().getState(Actions.selectedConv);
            setConvId(newConvId);
            fetchMessages(newConvId);
        });

        const unsubUser = StateManager.getInstance().subscribe(Actions.authUser, () => {
            console.log('\n\n\nSetting auth user: ', StateManager.getInstance().getState(Actions.authUser));
            setUser(StateManager.getInstance().getState(Actions.authUser));
        });

        return () => {
            unsubLogin();
            unsubConv();
            unsubUser();
        }
    }, []);
    
    // Helper to fetch data safely (without relying on closures for state)
    const fetchConversations = (currentUserId: string) => {
        if (!currentUserId) return;
        
        console.log('polling convs for:', currentUserId);
        axios.get('/api/v1/conversations/sync', { params: { user_id: currentUserId } })
            .then(res =>{
                 // Only update if changed? For now just update.
                 // Ideally deep compare, but StateManager notifies always.
                StateManager.getInstance().setState(Actions.allConvs, [...res.data]);
            })
            .catch((err) => {
                console.warn('failed to retrieve convs: ', err);
            });
    }
    
    const fetchMessages = (currentConvId: string) => {
        if (!currentConvId) return;

        console.log('polling messages for:', currentConvId);
        axios.get('/api/v1/messages/sync', { params: { conv_id: currentConvId } })
            .then(res => {
                const oldMessages = StateManager.getInstance().getState(Actions.messages) || {};
                // Only update if changed logic could go here
                StateManager.getInstance().setState(Actions.messages, { ...oldMessages, [currentConvId]: [...res.data]});
            })
            .catch(err => console.error(err));
    }
    
    // Polling Effect
    useEffect(() => {
        const interval = setInterval(() => {
            const currentUser = StateManager.getInstance().getState(Actions.authUser);
            const currentConvId = StateManager.getInstance().getState(Actions.selectedConv);

            if (currentUser && currentUser._id) {
                fetchConversations(currentUser._id);
            }
            if (currentConvId) {
                fetchMessages(currentConvId);
            }
        }, 2000); // Poll every 2 seconds

        return () => clearInterval(interval);
    }, []);

    // Initial fetch when User/Conv changes
    useEffect(() => {
        console.log('the user id: ', user._id);
        if (user._id) fetchConversations(user._id);
    }, [user]);

    return (
        <div className='app'>
            <div className='app__body'>
                {!loggedIn && <Login />}
                {loggedIn && <Sidebar/>}
                {convId !== '' && <Chat/>}
            </div>
        </div>
    );
}

export default App;