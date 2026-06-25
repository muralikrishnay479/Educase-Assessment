

import React from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';

export const ProfileView = () => {

  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="w-full h-[55px] bg-surface border-b border-border-header flex items-center px-4">
        <h2 className="text-lg font-medium text-text-primary tracking-tight">
          Account Settings
        </h2>
      </div>
      
      <div className="p-space-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-4 mb-space-6">
            <div className="relative w-[76px] h-[76px]">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="Avatar" 
                className="w-full h-full object-cover rounded-full"
              />
              <div className="absolute bottom-0 right-0 w-[24px] h-[24px] bg-primary rounded-full flex items-center justify-center border border-surface shadow-sm cursor-pointer">
                <svg className="w-3 h-3 text-text-inverse" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z"/>
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-md font-medium text-text-primary">Marry Doe</h3>
              <p className="text-base text-text-secondary">Marry@Gmail.Com</p>
            </div>
          </div>
          <p className="text-base text-text-primary leading-[22px]">
            Lorem Ipsum dolor sit amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam.
          </p>
          <div className="border-b border-dashed border-border w-full my-space-4" />
        </div>
        <div className="pb-4">
          <Button variant="secondary" onClick={() => navigate('/')}>Logout</Button>
        </div>
      </div>
    </div>
  );
}
