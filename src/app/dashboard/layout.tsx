import SideNav from './sidenav';
import type React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      {/* Left Sidebar Layout */}
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      
      {/* 🌟 Ab children bilkul active hai aur pages ka data yahan render hoga */}
      <div className="grow p-6 md:overflow-y-auto md:p-12">
        {children}
      </div>
    </div>
  );
}