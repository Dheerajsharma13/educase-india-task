import React from 'react';

const Profile = () => {
    return (
        <div className="h-full bg-agency-selector font-rubik">
            <div className="bg-white p-4 shadow-sm mb-6">
                <h1 className="text-lg font-medium text-dark">Account Settings</h1>
            </div>

            <div className="px-6">
                <div className="flex items-start gap-4 mb-6">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden">
                            <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute bottom-0 right-0 bg-primary p-1.5 rounded-full border-2 border-white translate-x-1 translate-y-1">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="12" cy="13" r="4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>

                    <div className="pt-2">
                        <h2 className="text-dark font-medium text-lg leading-tight">Marry Doe</h2>
                        <p className="text-dark text-sm">Marry@Gmail.Com</p>
                    </div>
                </div>

                <div className="text-dark text-sm leading-relaxed border-t border-dashed border-gray-300 pt-6">
                    <p>
                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Profile;
