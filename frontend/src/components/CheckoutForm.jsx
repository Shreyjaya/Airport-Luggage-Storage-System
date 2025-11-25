import { useState } from 'react'

export default function CheckOutForm() {
  const [lockerId, setLockerId] = useState('')

  const handleCheckout = (e) => {
    e.preventDefault()
    alert(`Checked out locker #${lockerId}`)
    setLockerId('')
  }

  return (
    <form onSubmit={handleCheckout} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Check-Out Luggage</h2>
      <input
        type="number"
        placeholder="Locker ID"
        className="w-full mb-4 p-2 border rounded"
        value={lockerId}
        onChange={e => setLockerId(e.target.value)}
        required
      />
      <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">
        Check Out
      </button>
    </form>
  )
}
