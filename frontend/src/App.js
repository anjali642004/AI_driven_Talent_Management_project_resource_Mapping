import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./MainLayout";
import DashboardPage from "./DashboardPage";
import UploadData from "./UploadData";
import AIQuery from "./AIQuery";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="upload" element={<UploadData />} />
          <Route path="aiquery" element={<AIQuery />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
