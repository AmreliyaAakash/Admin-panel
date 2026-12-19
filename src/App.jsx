import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Layout } from './components/layout';
import { WelcomeSplash } from './components/common';
import {
  Ecommerce, Orders, Employees, Customers, Calendar, Kanban, Editor, ColorPicker,
  Line, Area, Bar, Pie
} from './pages';
import './App.css';

const App = () => (
  <BrowserRouter>
    <WelcomeSplash />
    <Layout>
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
    </Layout>
  </BrowserRouter>
);

export default App;
