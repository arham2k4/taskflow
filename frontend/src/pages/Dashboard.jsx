import Navbar from '../components/Navbar'

function StatCard({ label, value, color }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow text-center">
      <p className="text-gray-500">{label}</p>
      <p className={`text-4xl font-bold ${color}`}>{value}</p>
    </div>
  )
}

function Dashboard({ tasks }) {
  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const pending = total - completed

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-3xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total" value={total} color="text-blue-600" />
          <StatCard label="Completed" value={completed} color="text-green-600" />
          <StatCard label="Pending" value={pending} color="text-orange-500" />
        </div>
      </div>
    </div>
  )
}

export default Dashboard