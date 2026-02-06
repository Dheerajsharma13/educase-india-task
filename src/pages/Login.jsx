import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';

const Login = () => {
    const navigate = useNavigate();

    return (
        <div className="h-full p-6 flex flex-col">
            <div className="mt-8 mb-6">
                <h1 className="text-2xl font-medium text-dark mb-2 w-2/3 leading-tight">
                    Signin to your PopX account
                </h1>
                <p className="text-light text-sm w-3/4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                </p>
            </div>

            <form className="flex flex-col space-y-2">
                <Input
                    label="Email Address"
                    placeholder="Enter email address"
                />
                <Input
                    label="Password"
                    placeholder="Enter password"
                    type="password"
                />

                <div className="mt-4">
                    <Button variant="secondary" className="bg-[#CBCBCB] text-white hover:bg-gray-400" onClick={(e) => { e.preventDefault(); navigate('/account'); }}>
                        Login
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default Login;
