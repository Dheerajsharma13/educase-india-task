import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col justify-end h-full p-6 pb-10 space-y-2">
            <h1 className="text-3xl font-medium text-dark mb-2">Welcome to PopX</h1>
            <p className="text-light text-lg mb-8 leading-snug">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>

            <div className="space-y-4 w-full">
                <Button onClick={() => navigate('/register')}>
                    Create Account
                </Button>
                <Button variant="secondary" onClick={() => navigate('/login')}>
                    Already Registered? Login
                </Button>
            </div>
        </div>
    );
};

export default Landing;
