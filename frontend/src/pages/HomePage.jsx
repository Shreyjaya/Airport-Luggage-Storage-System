import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center">
          Welcome to Airport Luggage Storage System
        </h1>

        {/* Interactive image */}
        <div className="mb-6 flex flex-col items-center">
          <img
            src="/bag1.jpg" // change to your actual filename in public
            alt="Baggage Storage"
            className="rounded-lg shadow-md max-h-60 object-contain transition-transform duration-300 hover:scale-105 cursor-pointer"
            title="Click to Login / Check-In"
            onClick={() => navigate("/checkIn")}
          />
          <span className="text-sm text-blue-500 mt-2 animate-pulse cursor-pointer" onClick={() => navigate("/checkIn")}>
            Click the image to Login or Check-In!
          </span>
        </div>

        <p className="mb-4 text-gray-700">
          We offer secure and convenient locker storage for travelers at the airport.
          Choose from Small, Medium, Large, and Special lockers, with flexible hourly billing.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-2 text-blue-500">Features:</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-1">
          <li>Total lockers overview: Free & Occupied</li>
          <li>Search by locker number</li>
          <li>Filter by locker type</li>
          <li>Configurable hourly billing system</li>
          <li>Easy check-in and check-out system</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6 mb-2 text-blue-500">About Us:</h2>
        <p className="text-gray-700">
          We aim to provide travelers a safe, automated, and efficient storage solution at airports,
          saving time and ensuring peace of mind. Our smart system ensures real-time locker tracking and billing.
        </p>

        <div className="mt-8 text-center">
          <button
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition duration-200 shadow"
            onClick={() => navigate("/checkIn")}
          >
            Login &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
