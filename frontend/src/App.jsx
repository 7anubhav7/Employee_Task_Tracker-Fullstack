import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Employees from "./components/Employees";
import Tasks from "./components/Tasks";

function App() {
  const [currentView, setCurrentView] = useState("dashboard");

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "employees":
        return <Employees />;
      case "tasks":
        return <Tasks />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <nav className="nav">
            <h1 className="text-xl font-bold">Employee Task Tracker</h1>
            <ul className="nav-links">
              <li>
                <a
                  href="#"
                  className={currentView === "dashboard" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentView("dashboard");
                  }}
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className={currentView === "employees" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentView("employees");
                  }}
                >
                  Employees
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className={currentView === "tasks" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentView("tasks");
                  }}
                >
                  Tasks
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="container">{renderView()}</main>
    </div>
  );
}

export default App;
