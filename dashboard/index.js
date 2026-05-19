import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';    
import"./index.css";
import Home from './src/components/Home';


const root=ReactDOM.createRoot(document.getElemnetById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Add other routes here */}
    </Routes>
  </BrowserRouter>
);