import React, { useState, useEffect } from "react";

// Default sample/mock data
const defaultData = [
  { id: 1, lockerId: "A101", passengerName: "Ravi Kumar", checkInTime: "2025-08-05T10:00:00", checkOutTime: "2025-08-05T14:30:00", luggageCount: 2, feePaid: 300, status: "Checked-Out" },
  { id: 2, lockerId: "A102", passengerName: "Anjali Mehta", checkInTime: "2025-08-05T11:30:00", checkOutTime: "2025-08-05T16:00:00", luggageCount: 1, feePaid: 150, status: "Checked-Out" },
  { id: 3, lockerId: "B201", passengerName: "John Smith", checkInTime: "2025-08-05T09:15:00", checkOutTime: "2025-08-05T13:45:00", luggageCount: 3, feePaid: 450, status: "Checked-Out" },
  { id: 4, lockerId: "C301", passengerName: "Priya Sharma", checkInTime: "2025-08-05T08:00:00", checkOutTime: "2025-08-05T10:00:00", luggageCount: 1, feePaid: 100, status: "Checked-Out" },
  { id: 5, lockerId: "D404", passengerName: "Mohit Jain", checkInTime: "2025-08-05T07:30:00", checkOutTime: "2025-08-05T09:30:00", luggageCount: 2, feePaid: 200, status: "Checked-Out" }
];

const PAGE_SIZE = 5;

const SessionHistory = () => {
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("checkInTime");
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const [liveSessions, setLiveSessions] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const sessions = JSON.parse(localStorage.getItem("sessionHistory") || "[]");
    setLiveSessions(sessions);
  }, []);

  // Combine live and static data (live first)
  const all = [...liveSessions, ...defaultData];

  // Filtering
  const filtered = all.filter(
    session => statusFilter === "All" || session.status === statusFilter
  );

  // Sorting
  const sorted = [...filtered].sort((a, b) => {
    let vA = a[sortBy];
    let vB = b[sortBy];
    if (sortBy.includes("Time") && vA && vB) {
      vA = new Date(vA);
      vB = new Date(vB);
    }
    if (vA < vB) return sortDir === "asc" ? -1 : 1;
    if (vA > vB) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Sorting util
  const handleSort = col => {
    if (sortBy === col) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortBy(col);
      setSortDir("asc");
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-semibold mb-4">Session History</h2>
      {/* Filter and controls */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-3">
        <select
          value={statusFilter}
          onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
          className="border-gray-300 rounded px-3 py-2"
        >
          <option value="All">All</option>
          <option value="Checked-Out">Checked-Out</option>
          <option value="Checked-In">Checked-In</option>
        </select>
        <span className="text-gray-500 text-sm">({sorted.length} results)</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-6 text-left cursor-pointer" onClick={() => handleSort("lockerId")}>
                Locker ID {sortBy === "lockerId" && (sortDir === "asc" ? "▲" : "▼")}
              </th>
              <th className="py-3 px-6 text-left cursor-pointer" onClick={() => handleSort("passengerName")}>
                Passenger {sortBy === "passengerName" && (sortDir === "asc" ? "▲" : "▼")}
              </th>
              <th className="py-3 px-6 text-left cursor-pointer" onClick={() => handleSort("checkInTime")}>
                Check-In {sortBy === "checkInTime" && (sortDir === "asc" ? "▲" : "▼")}
              </th>
              <th className="py-3 px-6 text-left cursor-pointer" onClick={() => handleSort("checkOutTime")}>
                Check-Out {sortBy === "checkOutTime" && (sortDir === "asc" ? "▲" : "▼")}
              </th>
              <th className="py-3 px-6 text-left cursor-pointer" onClick={() => handleSort("luggageCount")}>
                Luggage {sortBy === "luggageCount" && (sortDir === "asc" ? "▲" : "▼")}
              </th>
              <th className="py-3 px-6 text-left cursor-pointer" onClick={() => handleSort("feePaid")}>
                Fee Paid {sortBy === "feePaid" && (sortDir === "asc" ? "▲" : "▼")}
              </th>
              <th className="py-3 px-6 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm font-medium">
            {paged.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50 transition duration-200">
                <td className="py-3 px-6">{item.lockerId}</td>
                <td className="py-3 px-6">{item.passengerName}</td>
                <td className="py-3 px-6">{new Date(item.checkInTime).toLocaleString()}</td>
                <td className="py-3 px-6">
                  {item.checkOutTime
                    ? new Date(item.checkOutTime).toLocaleString()
                    : <span className="text-gray-400 italic">In locker</span>}
                </td>
                <td className="py-3 px-6 text-center">{item.luggageCount}</td>
                <td className="py-3 px-6 text-green-600 font-semibold">
                  {item.feePaid > 0 ? <>₹{item.feePaid}</> : <span className="text-gray-400 font-normal">-</span>}
                </td>
                <td className="py-3 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === "Checked-Out" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex justify-end items-center gap-1 mt-3">
        <button
          className={`px-3 py-1 rounded bg-gray-200 text-gray-600 text-sm font-medium ${page === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-200"}`}
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >Prev</button>
        <span className="px-2">{page} / {totalPages}</span>
        <button
          className={`px-3 py-1 rounded bg-gray-200 text-gray-600 text-sm font-medium ${page === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-200"}`}
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >Next</button>
      </div>
    </div>
  );
};

export default SessionHistory;
