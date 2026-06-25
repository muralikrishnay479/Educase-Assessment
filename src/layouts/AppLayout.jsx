import React from 'react';
import { Outlet } from 'react-router';

export const AppLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-4">
    
      <div className="w-[375px] h-[812px] bg-surface-secondary  overflow-hidden flex flex-col relative outline-1 outline-slate-200 ">
        <Outlet />
      </div>
    </div>
  );
};