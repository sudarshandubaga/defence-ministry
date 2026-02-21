import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Agnipath from './pages/Agnipath';
import OfficerEntry from './pages/OfficerEntry';
import JcoOrEntry from './pages/JcoOrEntry';
import RallySchedule from './pages/RallySchedule';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="agnipath" element={<Agnipath />} />
          <Route path="officer-entry" element={<OfficerEntry />} />
          <Route path="jco-or-entry" element={<JcoOrEntry />} />
          <Route path="rally-schedule" element={<RallySchedule />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
