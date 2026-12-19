import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Sidebar, Navbar, Footer } from './Component';
import {
  Ecommerce, Orders, Employees, Customers, Calendar, Kanban, Editor, ColorPicker,
  Line, Area, Bar, Pie
} from './pages';
import { useStateContext } from './context/ContextProvider';
import './App.css';

const App = () => {
  const { themeStyles, darkMode, mobileMenuOpen, setMobileMenuOpen } = useStateContext();
  const [globalSearch, setGlobalSearch] = useState('');

  return (
    <div style={themeStyles} className={darkMode ? 'dark' : ''}>
      <BrowserRouter>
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

            <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-[1600px] mx-auto">
              <Routes>
                <Route path="/" element={<Ecommerce />} />
                <Route path="/ecommerce" element={<Ecommerce />} />

                <Route path="/orders" element={<Orders />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/customers" element={<Customers />} />

                <Route path="/calendar" element={<Calendar />} />
                <Route path="/kanban" element={<Kanban />} />
                <Route path="/editor" element={<Editor />} />
                <Route path="/color-picker" element={<ColorPicker />} />

                <Route path="/line" element={<Line />} />
                <Route path="/area" element={<Area />} />
                <Route path="/bar" element={<Bar />} />
                <Route path="/pie" element={<Pie />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
