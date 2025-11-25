import { useState } from "react";
import CheckIn from "./pages/CheckIn";
import LockerDashboard from "./pages/LockerDashboard";
import CheckOut from "./pages/CheckOut";
import RevenueReport from "./pages/RevenueReport";
import SessionHistory from "./pages/SessionHistory";

function App() {
  const [tab, setTab] = useState("Dashboard");

  const renderTab = () => {
    switch (tab) {
      case "Dashboard":
        return <LockerDashboard />;
      case "Check-In":
        return <CheckIn />;
      case "Check-Out":
        return <CheckOut />;
      case "History":
        return <SessionHistory />;
      case "Revenue":
        return <RevenueReport />;
      default:
        return <LockerDashboard />;
    }
  };

  const tabs = [
    { name: "Dashboard" },
    { name: "Check-In" },
    { name: "Check-Out" },
    { name: "History" },
    { name: "Revenue" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">
            ✈️ Airport Luggage Storage
          </h1>
          <div className="space-x-4 hidden md:flex">
            {tabs.map(({ name }) => (
              <button
                key={name}
                onClick={() => setTab(name)}
                className={`px-3 py-2 rounded-md transition-all duration-200 ${
                  tab === name
                    ? "bg-white text-blue-600 font-semibold shadow-sm"
                    : "hover:bg-blue-500"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          {/* Mobile dropdown toggle can be added here if needed */}
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-grow px-6 py-4">
        {renderTab()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Airport Luggage Storage System | All
          Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
