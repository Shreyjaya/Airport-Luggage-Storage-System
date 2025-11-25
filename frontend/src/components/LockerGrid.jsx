export default function LockerGrid() {
  const lockers = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    status: Math.random() < 0.5 ? 'available' : 'occupied'
  }))

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Locker Status</h2>
      <div className="grid grid-cols-4 gap-4">
        {lockers.map(locker => (
          <div
            key={locker.id}
            className={`p-4 rounded-lg shadow-md text-white text-center ${
              locker.status === 'available' ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            Locker #{locker.id}
            <br />
            {locker.status}
          </div>
        ))}
      </div>
    </div>
  )
}
