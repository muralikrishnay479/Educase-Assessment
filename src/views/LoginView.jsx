import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { TextField } from '../components/TextField';

export const LoginView = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
   <div className="flex flex-col h-full  animate-fade-in  px-space-5 py-space-10">
      <div className="mb-space-8">
        <h1 className="text-xl font-medium text-text-primary leading-tight">
          Signin to your<br />PopX account
        </h1>
        <p className="text-base text-text-secondary mt-2">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.
        </p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/profile'); }} className="flex flex-col flex-1 pb-4">
        <div>
          <TextField label="Email Address" type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Password" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <Button type="submit" variant="primary">Login</Button>
      </form>
    </div>
  )
}
