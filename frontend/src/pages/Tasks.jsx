import Navbar from '../components/Navbar'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'

function Tasks({ tasks, addTask, toggleTask, deleteTask }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-xl mx-auto py-10 px-4 space-y-4">
        <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
        <TaskForm onAdd={addTask} />
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
        ))}
      </div>
    </div>
  )
}

export default Tasks