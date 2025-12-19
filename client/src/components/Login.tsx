import React, { useState } from 'react'
import { AxiosResponse } from "axios";
import axios from '../axios'
import { StateManager } from '../utils/StateManager';
import { Actions } from '../utils/consts';

interface AuthResponse {
    token: string;
    user: User;
}

interface User {
    _id: string;
    name: string;
    email: string;
    avatar: string;
}

const Login = () => {
    const [name, setName] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const result: AxiosResponse<AuthResponse> = await axios.post("/auth/", {
                name: name,
            });

            StateManager.getInstance().setState(Actions.loggedIn, true);
            StateManager.getInstance().setState(Actions.authUser, {...result.data.user});
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className='app__auth'>
            <div className='login-container'>
                <h2>Login</h2>
                <form onSubmit={handleLogin}>
                    <input 
                        type="text" 
                        placeholder="Enter your username" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ padding: '10px', fontSize: '16px', marginRight: '10px' }}
                    />
                    <button type="submit" style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
