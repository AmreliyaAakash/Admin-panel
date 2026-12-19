import React, { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useStateContext } from '../../context/ContextProvider';

const Layout = ({ children }) => {
  const { mobileMenuOpen, setMobileMenuOpen } = useStateContext();
  const [globalSearch, setGlobalSearch] = useState('');

  return (
    <div className="min-h-screen w-full bg-[hsl(var(--background))] text-[hsl(var(--foreground))] flex transition-colors duration-200">
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar globalSearch={globalSearch} setGlobalSearch={setGlobalSearch} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-[1600px] mx-auto">{children}</main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
