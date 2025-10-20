import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Bai1 from "./Bai1";
import Bai2 from "./Bai2";
import Bai3 from "./Bai3";

const App: React.FC = () => {
  return (
    <Router>
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h1>Bài của Trần Đình Nhân</h1>

        <nav style={{ marginBottom: "20px" }}>
          <Link to="/bai1" style={{ marginRight: "15px" }}>Bài 1</Link>
          <Link to="/bai2" style={{ marginRight: "15px" }}>Bài 2</Link>
          <Link to="/bai3">Bài 3</Link>
        </nav>

        <Routes>
          <Route path="/bai1" element={<Bai1 />} />
          <Route path="/bai2" element={<Bai2 />} />
        
          <Route path="/bai3/*" element={<Bai3 />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
