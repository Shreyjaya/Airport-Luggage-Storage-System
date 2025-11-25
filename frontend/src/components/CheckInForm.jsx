import { useState } from 'react'

export default function CheckInForm() {
  const [form, setForm] = useState({ name: '', phone: '', hours: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Checked in: ${form.name} for ${form.hours} hours`)
    setForm({ name: '', phone: '', hours: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Check-In Luggage</h2>
      <input
        type="text"
        placeholder="Name"
        className="w-full mb-3 p-2 border rounded"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        type="tel"
        placeholder="Phone Number"
        className="w-full mb-3 p-2 border rounded"
        value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Duration (in hours)"
        className="w-full mb-4 p-2 border rounded"
        value={form.hours}
        onChange={e => setForm({ ...form, hours: e.target.value })}
        required
      />
      <button type="submit" className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800">
        Check In
      </button>
    </form>
  )
}
