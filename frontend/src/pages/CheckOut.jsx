import { useState } from "react";

function CheckOut() {
  const [sessionId, setSessionId] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const generateDummyData = () => {
    const lockerTypes = ["Small", "Medium", "Large", "Special"];
    const randomType = lockerTypes[Math.floor(Math.random() * lockerTypes.length)];
    const hoursStored = Math.floor(Math.random() * 12) + 1;
    let billingAmount;
    if (hoursStored <= 1) billingAmount = 100;
    else if (hoursStored <= 3) billingAmount = 200;
    else if (hoursStored <= 6) billingAmount = 300;
    else billingAmount = 500;
    const now = new Date();
    const checkInTime = new Date(now.getTime() - hoursStored * 60 * 60 * 1000);
    return {
      lockerId: {
        lockerNumber: `L-${Math.floor(Math.random() * 100) + 1}`,
        type: randomType
      },
      checkInTime: checkInTime.toISOString(),
      checkOutTime: now.toISOString(),
      billingAmount,
      duration: hoursStored
    };
  };

  const handleCheckout = () => {
    if (!sessionId) {
      alert("Please enter a Session ID");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setReceipt(generateDummyData());
      setShowPaymentOptions(true);
      setLoading(false);
    }, 500);
  };

  const handlePaymentSelection = (method) => {
    setPaymentMethod(method);
    setShowPaymentOptions(false);
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-100"
      style={{
        backgroundImage: 'url("/bag3.jpg")', // Use your suitcase/bags image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        filter: 'brightness(0.97)',
      }}
    >
      <div className="max-w-md w-full p-6 bg-white bg-opacity-90 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Luggage Check-Out</h2>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Session ID
          </label>
          <input
            type="text"
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        <button
          onClick={handleCheckout}
          disabled={loading || !sessionId}
          className={`w-full px-6 py-3 rounded-md text-white font-medium ${
            loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Processing..." : "Checkout"}
        </button>

        {receipt && (
          <div className="mt-6 bg-white p-6 rounded-lg shadow border border-green-200">
            <h3 className="text-xl font-semibold mb-4 text-green-700 border-b pb-2">
              Receipt
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-500">Locker Type</p>
                <p className="font-medium capitalize">{receipt.lockerId.type.toLowerCase()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Locker Number</p>
                <p className="font-medium">{receipt.lockerId.lockerNumber}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-500">Check-In Time</p>
                <p className="font-medium text-sm">{formatTime(receipt.checkInTime)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Check-Out Time</p>
                <p className="font-medium text-sm">{formatTime(receipt.checkOutTime)}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-500">Storage Duration</p>
                <p className="font-medium">
                  {receipt.duration} {receipt.duration === 1 ? "hour" : "hours"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment Method</p>
                <p className="font-medium capitalize">
                  {paymentMethod ? paymentMethod.toLowerCase() : "Not selected"}
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="font-bold text-2xl text-green-700">₹{receipt.billingAmount}</p>
            </div>
            {showPaymentOptions && (
              <div className="mt-6">
                <h4 className="text-lg font-medium mb-3">Select Payment Method</h4>
                <div className="grid grid-cols-2 gap-3">
                  {["UPI", "Credit Card", "Debit Card", "Cash"].map((method) => (
                    <button
                      key={method}
                      onClick={() => handlePaymentSelection(method)}
                      className={`p-3 border rounded-md text-sm font-medium ${
                        paymentMethod === method
                          ? "bg-green-100 border-green-500 text-green-700"
                          : "bg-white border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {paymentMethod && (
              <div className="mt-4 pt-4 border-t text-center">
                <p className="text-xs text-gray-500">Thank you for using our service</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckOut;
