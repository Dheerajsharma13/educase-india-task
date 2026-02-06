import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';

const Register = () => {
    const navigate = useNavigate();
    const [isAgency, setIsAgency] = useState('yes');

    return (
        <div className="h-full p-6 flex flex-col overflow-y-auto">
            <div className="mt-8 mb-6">
                <h1 className="text-2xl font-medium text-dark mb-4 w-2/3 leading-tight">
                    Create your PopX account
                </h1>
            </div>

            <form className="flex flex-col space-y-1 mb-20">
                <Input label="Full Name" placeholder="Marry Doe" required />
                <Input label="Phone number" placeholder="Marry Doe" required />
                <Input label="Email address" placeholder="Marry Doe" required />
                <Input label="Password" placeholder="Marry Doe" required type="password" />
                <Input label="Company name" placeholder="Marry Doe" />

                <div className="mb-6">
                    <label className="block text-dark font-medium text-sm mb-2">Are you an Agency?<span className="text-red-500">*</span></label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isAgency === 'yes' ? 'border-primary bg-primary' : 'border-gray-400'}`}>
                                {isAgency === 'yes' && <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
                            </div>
                            <input type="radio" name="agency" className="hidden" value="yes" checked={isAgency === 'yes'} onChange={() => setIsAgency('yes')} />
                            <span className="text-dark text-sm">Yes</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isAgency === 'no' ? 'border-primary bg-primary' : 'border-gray-400'}`}>
                                {isAgency === 'no' && <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
                            </div>
                            <input type="radio" name="agency" className="hidden" value="no" checked={isAgency === 'no'} onChange={() => setIsAgency('no')} />
                            <span className="text-dark text-sm">No</span>
                        </label>
                    </div>
                </div>

                <Button onClick={(e) => { e.preventDefault(); navigate('/account'); }}>
                    Create Account
                </Button>
            </form>
        </div>
    );
};

export default Register;
