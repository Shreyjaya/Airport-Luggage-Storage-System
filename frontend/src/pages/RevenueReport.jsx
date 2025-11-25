import React from 'react';

const RevenueReport = () => {
  // Sample data
  const lockerUtilization = [
    { type: 'Small', used: 36, total: 120, percentage: 30.0 },
    { type: 'Medium', used: 25, total: 90, percentage: 27.8 },
    { type: 'Large', used: 24, total: 60, percentage: 40.0 },
    { type: 'Special', used: 6, total: 30, percentage: 20.0 }
  ];

  const sessionStats = [
    { label: 'Total Sessions', value: 3 },
    { label: 'Active Sessions', value: 2 },
    { label: 'Completed Sessions', value: 1 },
    { label: 'Average Duration', value: '7.0h' }
  ];

  const peakHours = [
    { hour: '8-9 AM', usage: 35 },
    { hour: '9-10 AM', usage: 60 },
    { hour: '10-11 AM', usage: 75 },
    { hour: '11-12 PM', usage: 80 },
    { hour: '12-1 PM', usage: 65 },
    { hour: '1-2 PM', usage: 50 },
    { hour: '2-3 PM', usage: 55 },
    { hour: '3-4 PM', usage: 70 },
    { hour: '4-5 PM', usage: 85 },
    { hour: '5-6 PM', usage: 90 }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Analytics</span>
      </div>

      {/* Today's Revenue Card */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-5 rounded-lg shadow mb-6">
        <h3 className="text-lg font-medium mb-1">Today's Revenue</h3>
        <p className="text-3xl font-bold">$1,000</p>
        <p className="text-blue-100 text-sm mt-1">+12% from yesterday</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Locker Utilization */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Locker Utilization by Type</h3>
          <div className="space-y-3">
            {lockerUtilization.map((item) => (
              <div key={item.type} className="flex items-center">
                <span className="w-20 font-medium">{item.type}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.used}/{item.total}</span>
                    <span>{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${
                        item.type === 'Small' ? 'bg-green-500' :
                        item.type === 'Medium' ? 'bg-blue-500' :
                        item.type === 'Large' ? 'bg-purple-500' : 'bg-yellow-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Session Statistics */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Session Statistics</h3>
          <div className="grid grid-cols-2 gap-4">
            {sessionStats.map((stat) => (
              <div key={stat.label} className="bg-white p-3 rounded shadow-sm">
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-xl font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Peak Usage Hours */}
      <div className="mt-6 bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Peak Usage Hours</h3>
        <div className="flex items-end h-48 gap-1 border-b border-gray-200">
          {peakHours.map((hour) => (
            <div 
              key={hour.hour} 
              className="flex-1 flex flex-col items-center group relative"
              title={`${hour.usage}% usage at ${hour.hour}`}
            >
              <div 
                className="w-full bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm hover:from-blue-500 hover:to-blue-400 transition-all"
                style={{ height: `${hour.usage}%` }}
              ></div>
              <span className="text-xs text-gray-500 mt-1">{hour.hour.split(' ')[0]}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-3">Peak usage occurs between 4-6 PM with 85-90% utilization</p>
      </div>
    </div>
  );
};

export default RevenueReport;