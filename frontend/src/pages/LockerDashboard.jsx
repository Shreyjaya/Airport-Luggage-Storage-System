import { useState, useEffect } from "react";
import { Bar } from 'react-chartjs-2';
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const mockLockers = [
  { id: "S101", type: "Small", occupied: true, lastUsed: "2023-05-15T10:30:00", location: "Terminal 1, Zone A", size: "40×40×40 cm" },
  { id: "S102", type: "Small", occupied: false, lastUsed: "2023-05-16T14:45:00", location: "Terminal 1, Zone A", size: "40×40×40 cm" },
  { id: "M201", type: "Medium", occupied: true, lastUsed: "2023-05-17T09:15:00", location: "Terminal 2, Zone B", size: "60×50×50 cm" },
  { id: "L301", type: "Large", occupied: false, lastUsed: "2023-05-16T16:20:00", location: "Terminal 1, Zone C", size: "80×60×60 cm" },
  { id: "L302", type: "Large", occupied: true, lastUsed: "2023-05-17T11:10:00", location: "Terminal 1, Zone C", size: "80×60×60 cm" },
  { id: "SP401", type: "Special", occupied: false, lastUsed: "2023-05-15T13:25:00", location: "Terminal 2, Zone D", size: "Custom" },
  { id: "SP402", type: "Special", occupied: true, lastUsed: "2023-05-17T15:40:00", location: "Terminal 2, Zone D", size: "Custom" },
  { id: "M202", type: "Medium", occupied: false, lastUsed: "2023-05-16T12:00:00", location: "Terminal 2, Zone B", size: "60×50×50 cm" },
];

const feeTable = [
  { range: "0–1 hour", fee: "₹100", example: "Short layovers" },
  { range: "1–3 hours", fee: "₹200", example: "Quick city tour" },
  { range: "3–6 hours", fee: "₹300", example: "Half-day exploration" },
  { range: "6+ hours", fee: "₹500", example: "Full day storage" },
];

const usageData = [
  { hour: "8-9", usage: 35 },
  { hour: "9-10", usage: 60 },
  { hour: "10-11", usage: 75 },
  { hour: "11-12", usage: 80 },
  { hour: "12-13", usage: 65 },
  { hour: "13-14", usage: 50 },
  { hour: "14-15", usage: 55 },
  { hour: "15-16", usage: 70 },
  { hour: "16-17", usage: 85 },
  { hour: "17-18", usage: 90 },
];

const usageChartData = {
  labels: usageData.map(d => d.hour),
  datasets: [
    {
      label: 'Locker Usage (%)',
      data: usageData.map(d => d.usage),
      backgroundColor: 'rgba(37, 99, 235, 0.7)',
      borderRadius: 8,
      borderWidth: 1,
      hoverBackgroundColor: 'rgba(37,99,235,0.9)',
    },
  ],
};

const usageChartOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: {
      enabled: true,
      callbacks: { label: (context) => `${context.parsed.y}% usage` }
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      max: 100,
      grid: { color: '#E5E7EB' },
      ticks: { callback: (value) => `${value}%` }
    },
    x: { grid: { display: false } }
  }
};

const suitcaseWallpaper = `url('data:image/svg+xml;utf8,
<svg width="40" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="40" height="40" fill="none"/>
  <g>
    <rect x="10" y="15" width="20" height="14" rx="4" fill="%23e0e7ef" stroke="%23789af6" stroke-width="1.5"/>
    <rect x="16" y="12" width="8" height="4" rx="2" fill="%23facc15" stroke="%23eab308" stroke-width="1"/>
    <rect x="18" y="10" width="4" height="4" rx="1" fill="%233b82f6"/>
  </g>
</svg>')`;

const LockerDashboard = () => {
  const [filterType, setFilterType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocker, setSelectedLocker] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showAvailable, setShowAvailable] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredLockers = mockLockers.filter((locker) => {
    const matchesType = filterType === "All" || locker.type === filterType;
    const matchesSearch =
      searchQuery === "" || locker.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAvailable = !showAvailable || !locker.occupied;
    return matchesType && matchesSearch && matchesAvailable;
  });

  const total = mockLockers.length;
  const occupied = mockLockers.filter((l) => l.occupied).length;
  const free = total - occupied;

  const formatDate = (dateString) => {
    if (!dateString) return "Never used";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const calculateUtilization = () => Math.round((occupied / total) * 100);

  const handleCheckInOut = (locker) => {
    alert(`${locker.occupied ? 'Checking out' : 'Checking in'} locker ${locker.id}`);
    setSelectedLocker(null);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#f3f4f6",
        backgroundImage: suitcaseWallpaper,
        backgroundSize: "40px 40px",
        backgroundRepeat: "repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Responsive Hero Section */}
      <div className="relative w-full h-[400px] sm:h-[500px] md:h-screen">
        <img
          src="/bag1.jpg"
          alt="Baggage Storage"
          className="object-cover w-full h-full"
          style={{ objectPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-center px-2">
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-3 md:mb-6 drop-shadow-lg">
            Airport Luggage Storage System
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-white bg-black bg-opacity-30 px-2 py-2 sm:px-4 sm:py-2 rounded mb-3 md:mb-8 drop-shadow">
            Safe. Convenient. Smart storage for travelers 24/7.
          </p>
          <button
            className="bg-blue-600 text-white px-4 py-2 sm:px-8 sm:py-3 rounded-lg text-base sm:text-lg font-medium shadow hover:bg-blue-700 transition-transform transform hover:scale-105"
            onClick={() => setShowAvailable((v) => !v)}
          >
            {showAvailable ? "Show All Lockers" : "See Available Lockers"}
          </button>
        </div>
      </div>

      {/* Responsive Stats Cards */}
      <div className="max-w-6xl mx-auto -mt-16 md:-mt-24 pb-8 sm:pb-12 px-2 sm:px-4">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 z-10 relative">
          {[
            { title: "Total Lockers", value: total, color: "bg-white" },
            { title: "Free Lockers", value: free, color: "bg-green-100" },
            { title: "Occupied Lockers", value: occupied, color: "bg-red-100" },
            { title: "Utilization Rate", value: `${calculateUtilization()}%`, color: "bg-blue-100" }
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`${stat.color} p-3 sm:p-6 rounded-xl shadow-xl text-center border border-gray-50 transform transition-all hover:scale-105 hover:shadow-2xl cursor-pointer hover:-translate-y-2`}
              onClick={() => { setActiveTab("lockers"); setFilterType("All"); }}
            >
              <div className="mb-1 sm:mb-2 text-base sm:text-lg font-medium opacity-90">{stat.title}</div>
              <div className="text-xl sm:text-4xl font-extrabold">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-3 sm:p-4 rounded-lg shadow flex flex-col sm:flex-row gap-4 items-center max-w-6xl mx-auto mb-6">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {["All", "Small", "Medium", "Large", "Special"].map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="🔍 Search Locker # (e.g. S101)"
          className="border border-gray-300 rounded p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors w-full sm:w-auto"
          onClick={() => {
            setFilterType("All");
            setSearchQuery("");
            setShowAvailable(false);
          }}
        >
          Clear Filters
        </button>
      </div>

      {/* Responsive Locker Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 mb-10 px-2">
        {filteredLockers.map((locker) => (
          <div
            key={locker.id}
            onClick={() => setSelectedLocker(locker)}
            className={`border-2 rounded-xl sm:rounded-2xl p-4 shadow-lg cursor-pointer transition-all transform hover:scale-105 hover:shadow-2xl hover:border-blue-400 ${
              locker.occupied ? "bg-red-50" : "bg-green-50"
            } ${selectedLocker?.id === locker.id ? "ring-2 ring-blue-500 scale-105" : ""}`}
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="text-base sm:text-lg font-semibold">Locker #{locker.id}</div>
                <div className="text-xs sm:text-sm text-gray-600">Type: {locker.type}</div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                locker.occupied ? "bg-red-200 text-red-800" : "bg-green-200 text-green-800"
              }`}>
                {locker.occupied ? "Occupied" : "Available"}
              </span>
            </div>
            <div className="mt-3 text-xs sm:text-sm space-y-1">
              <div className="flex items-center gap-1 text-gray-600">
                <span className="material-icons text-base">location_on</span> {locker.location}
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <span className="material-icons text-base">straighten</span> {locker.size}
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <span className="material-icons text-base">access_time</span> Last used: {formatDate(locker.lastUsed)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredLockers.length === 0 && (
        <div className="col-span-full text-center py-12 bg-white rounded-lg shadow mx-2">
          <div className="text-gray-400 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700">No lockers found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
          <button 
            onClick={() => {
              setFilterType("All");
              setSearchQuery("");
              setShowAvailable(false);
            }}
            className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Locker Details Modal */}
      {selectedLocker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 animate-fade-in">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold">Locker #{selectedLocker.id}</h3>
                <p className="text-sm text-gray-500">{selectedLocker.type} • {selectedLocker.size}</p>
              </div>
              <button 
                onClick={() => setSelectedLocker(null)}
                className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{selectedLocker.location}</span>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Last used: {formatDate(selectedLocker.lastUsed)}</span>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <span>
                  Status: 
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                    selectedLocker.occupied ? "bg-red-200 text-red-800" : "bg-green-200 text-green-800"
                  }`}>
                    {selectedLocker.occupied ? "Occupied" : "Available"}
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t">
              <div className="flex space-x-3">
                <button 
                  onClick={() => handleCheckInOut(selectedLocker)}
                  className={`flex-1 flex items-center justify-center py-2 px-4 rounded-lg ${
                    selectedLocker.occupied 
                      ? "bg-green-600 hover:bg-green-700 text-white" 
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  } transition-colors`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {selectedLocker.occupied ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 17l-4 4m0 0l-4-4m4 4V3" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7l4-4m0 0l4 4m-4-4v18" />
                    )}
                  </svg>
                  {selectedLocker.occupied ? "Check Out" : "Check In"}
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg transition-colors flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Maintenance
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Usage Visualization - Chart.js Bar */}
      <div className="bg-white p-3 sm:p-6 rounded-lg shadow max-w-6xl mx-auto mb-10">
        <h3 className="text-base sm:text-xl font-semibold text-gray-700 mb-2 sm:mb-4">Hourly Usage Pattern</h3>
        <Bar data={usageChartData} options={usageChartOptions} />
      </div>

      {/* Billing Table */}
      <div className="bg-white p-3 sm:p-6 rounded-lg shadow max-w-6xl mx-auto mb-10">
        <h3 className="text-base sm:text-xl font-semibold text-gray-700 mb-2 sm:mb-4">Storage Billing (Hourly)</h3>
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-xs sm:text-base">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 sm:p-3 text-left">Duration</th>
                <th className="p-2 sm:p-3 text-left">Charge</th>
                <th className="p-2 sm:p-3 text-left">Example Usage</th>
                <th className="p-2 sm:p-3 text-left"></th>
              </tr>
            </thead>
            <tbody>
              {feeTable.map((row) => (
                <tr 
                  key={row.range} 
                  className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="p-2 sm:p-3 font-medium">{row.range}</td>
                  <td className="p-2 sm:p-3">{row.fee}</td>
                  <td className="p-2 sm:p-3 text-gray-600">{row.example}</td>
                  <td className="p-2 sm:p-3 text-right">
                    <button className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm font-medium">
                      View Details →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-2 sm:mt-4 p-3 bg-blue-50 rounded-lg text-xs sm:text-sm text-blue-800">
          <p><strong>Note:</strong> Maximum daily charge is ₹500 (for 6+ hours). Payment is collected at check-out based on actual duration.</p>
        </div>
      </div>
    </div>
  );
};

export default LockerDashboard;
