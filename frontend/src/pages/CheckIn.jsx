import { useState, useEffect } from "react";

const lockerSizes = {
  Small: ["S101", "S102", "S103"],
  Medium: ["M201", "M202", "M203"],
  Large: ["L301", "L302", "L303"]
};

const luggageIcons = {
  Small: (
    <svg className="h-8 w-8 mx-auto text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 7V3h6v4" />
    </svg>
  ),
  Medium: (
    <svg className="h-8 w-8 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="5" y="6" width="14" height="12" rx="3" />
      <path d="M8 6V2h8v4" />
    </svg>
  ),
  Large: (
    <svg className="h-8 w-8 mx-auto text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="4" />
      <path d="M12 5V1h4v4" />
    </svg>
  ),
};

const CheckIn = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    luggageSize: "",
    duration: "",
    lockerNumber: "",
  });

  const [availableLockers, setAvailableLockers] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (formData.luggageSize) {
      setAvailableLockers(lockerSizes[formData.luggageSize]);
      setFormData(prev => ({ ...prev, lockerNumber: "" }));
    } else {
      setAvailableLockers([]);
    }
  }, [formData.luggageSize]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSizeSelect = (size) => {
    setFormData((prev) => ({ ...prev, luggageSize: size, lockerNumber: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setShowSuccess(true);

    // Store to localStorage for SessionHistory
    if (formData.name && formData.lockerNumber) {
      const newSession = {
        id: Date.now(),
        lockerId: formData.lockerNumber,
        passengerName: formData.name,
        checkInTime: new Date().toISOString(),
        checkOutTime: null,
        luggageCount: 1,
        feePaid: 0,
        status: "Checked-In"
      };
      const sessionArr = JSON.parse(localStorage.getItem("sessionHistory") || "[]");
      localStorage.setItem("sessionHistory", JSON.stringify([newSession, ...sessionArr]));
    }

    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        name: "",
        contact: "",
        luggageSize: "",
        duration: "",
        lockerNumber: "",
      });
    }, 3000);
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-gray-100 py-10 relative"
      style={{
        backgroundImage: 'url("/bag2.jpeg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="relative max-w-xl w-full bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200 animate-fade-in">
        <div className="bg-blue-600 p-6 text-white flex items-center gap-2 rounded-b-none">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="5" y="8" width="14" height="10" rx="3" />
            <path d="M9 8V4h6v4" />
          </svg>
          <div>
            <h2 className="text-2xl font-bold leading-tight">Luggage Check-In</h2>
            <p className="text-blue-100">Secure storage for your belongings</p>
          </div>
        </div>
        <div className="px-8 py-4 bg-blue-50 border-b border-blue-100 text-blue-900">
          <p>
            Fill out this simple form to check in your luggage. Select your desired locker size, provide your contact details, and choose the duration for storage. You'll be shown available lockers to choose from, and once you confirm, your belongings will be securely stored.
          </p>
        </div>
        {showSuccess && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 animate-in fade-in duration-300 flex items-center">
            <svg className="h-6 w-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <p>
              Luggage checked in successfully! Locker <span className="font-bold">#{formData.lockerNumber}</span> assigned.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8 space-y-7">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="John Doe"
              required
              autoComplete="off"
            />
          </div>
          {/* Contact */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="+91 9876543210"
              required
            />
          </div>
          {/* Luggage Size Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Luggage Size</label>
            <div className="grid grid-cols-3 gap-3">
              {["Small", "Medium", "Large"].map(size => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSizeSelect(size)}
                  className={`p-4 rounded-lg border-2 flex flex-col items-center hover:border-blue-500 transition-all 
                    ${formData.luggageSize === size ? "border-blue-600 bg-blue-50 shadow" : "border-gray-200 bg-white"}`}
                >
                  {luggageIcons[size]}
                  <span className="mt-2 font-semibold text-sm">{size}</span>
                  <span className="text-xs text-gray-600">
                    {size === "Small" ? "(up to 10kg)"
                      : size === "Medium" ? "(10-20kg)"
                      : "(20kg+)"}
                  </span>
                </button>
              ))}
            </div>
          </div>
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (hours)</label>
            <input
              type="number"
              name="duration"
              min="1"
              max="24"
              value={formData.duration}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="2"
              required
            />
          </div>
          {/* Locker Selection */}
          {availableLockers.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Available Lockers — <span className="capitalize">{formData.luggageSize}</span>
              </label>
              <div className="flex flex-wrap gap-3">
                {availableLockers.map(locker => (
                  <label
                    key={locker}
                    htmlFor={locker}
                    className={`flex flex-col items-center px-4 py-2 rounded-lg border cursor-pointer transition
                      ${formData.lockerNumber === locker ? "bg-blue-600 text-white border-blue-600 scale-105 shadow" : "bg-gray-50 text-gray-700 border-gray-300"}`}
                  >
                    <input
                      type="radio"
                      id={locker}
                      name="lockerNumber"
                      value={locker}
                      checked={formData.lockerNumber === locker}
                      onChange={handleChange}
                      className="hidden"
                      required
                    />
                    <span className="font-mono font-semibold">{locker}</span>
                    <span className="text-xs pt-1">Click to select</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 px-4 rounded-lg font-medium flex items-center justify-center transition ${
                isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
              } text-white text-lg`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
                  </svg>
                  Check-In Luggage
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckIn;
