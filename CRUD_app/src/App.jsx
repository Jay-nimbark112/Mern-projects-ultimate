import React from "react";
import Home from "./Home";
import Create from "./Create";
import Update from "./Update";
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/edit/:id" element={<Update />} />
    </Routes>
  );
}

export default App;