
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { TextField } from '../components/TextField';
import { RadioGroup } from '../components/RadioGroup';

export const RegisterView = () => {
  
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [agency, setAgency] = useState('yes');

  return (
    <div className="flex flex-col h-full p-space-5 pt-space-10 animate-fade-in ">
      <div className="mb-space-6">
        <h1 className="text-xl font-medium text-text-primary leading-tight">
          Create your<br />PopX account
        </h1>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/profile'); }} className="flex flex-col flex-1 justify-between pb-4">
        <div className="overflow-y-auto pr-1 max-h-[520px] scrollbar-none space-y-1 pt-2">
          <TextField label="Full Name" placeholder="Marry Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <TextField label="Phone number" type="tel" placeholder="8976543210" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <TextField label="Email address" type="email" placeholder="Marry@Gmail.Com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          <TextField label="Company name" placeholder="PopX Ventures" value={company} required={false} onChange={(e) => setCompany(e.target.value)} />
          <RadioGroup label="Are you an Agency?" name="agency" selectedValue={agency} onChange={setAgency} options={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }]} />
        </div>
        <div className="mt-space-4">
          <Button type="submit" variant="primary">Create Account</Button>
        </div>
      </form>
    </div>
  );
}