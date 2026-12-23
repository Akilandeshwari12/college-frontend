
import React, { useState } from "react";
import Sidebar from "./components/sidebar.jsx";
import Dashboard from "./pages/dashboard.jsx";
import Students from "./pages/Students.jsx";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        {activePage === "Dashboard" && <Dashboard />}
        {activePage === "Students" && <Students />}

        {activePage !== "Dashboard" &&
          activePage !== "Students" && (
            <h1>{activePage} Page Coming Soon</h1>
          )}
      </main>
    </div>
  );
}

export default App;
