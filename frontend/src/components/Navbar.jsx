export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'checkin', label: 'Check-In' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'checkout', label: 'Check-Out' },
    { id: 'analytics', label: 'Analytics' }
  ];

  return (
    <nav className="bg-blue-900 text-white px-4 py-3 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold">Airport Locker System</h1>
      <div className="space-x-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1 rounded-md hover:bg-blue-700 transition-colors ${
              activeTab === tab.id ? 'bg-blue-600 font-semibold' : ''
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}