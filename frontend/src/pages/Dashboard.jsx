import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import axios from "axios";
import TaskCard from "../components/TaskCard";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { logout, user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "", status: "pending", due_date: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/tasks");
      setTasks(data);
    } catch (error) { console.error("Error", error); }
  };

  useEffect(() => { fetchTasks(); }, []);

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    const newStatus = destination.droppableId;
    
    const updatedTasks = tasks.map((t) =>
      t._id === draggableId ? { ...t, status: newStatus } : t
    );
    setTasks(updatedTasks);

    try {
      await axios.put(`http://localhost:5000/api/tasks/${draggableId}`, { status: newStatus });
    } catch (error) { fetchTasks(); }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/tasks", newTask);
      setNewTask({ title: "", description: "", status: "pending", due_date: "" });
      setIsModalOpen(false);
      fetchTasks();
    } catch (error) { alert("Error adding task"); }
  };

  const deleteTask = async (id) => {
    if (confirm("Delete this task?")) {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchTasks();
    }
  };

  const columns = {
    pending: { title: "Pending" },
    "in-progress": { title: "In Progress" },
    completed: { title: "Completed" }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans selection:bg-blue-500/30">
      {/* 🌑 Dark Header */}
      <header className="bg-[#1a1a1a] border-b border-gray-800 px-8 py-5 flex justify-between items-center sticky top-0 z-20">
        <h1 className="text-xl font-light tracking-wide text-gray-100">OZi Task Management</h1>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-gray-800 px-3 py-1.5 rounded-full border border-gray-700">
            <div className="w-8 h-8 rounded-full bg-gray-600 overflow-hidden">
                <img src="https://i.pravatar.cc/150" alt="User" />
            </div>
            <span className="text-sm font-medium text-gray-300 pr-2">{user?.name}</span>
          </div>

          <button 
            onClick={() => navigate("/profile")}
            className="text-gray-400 hover:text-white text-sm font-medium transition-colors border border-gray-700 px-4 py-1.5 rounded-lg hover:bg-gray-800"
          >
            Profile
          </button>
          
          <button 
            onClick={logout} 
            className="text-gray-400 hover:text-white text-sm font-medium transition-colors border border-gray-700 px-4 py-1.5 rounded-lg hover:bg-gray-800"
          >
            Logout
          </button>
        </div>
      </header>

      {/* 🌑 Main Board Area */}
      <main className="p-10 overflow-x-auto">
        <div className="flex justify-between items-center mb-10">
            {/* You can add a filter or title here if needed, keeping it clean for now */}
            <div className="w-full"></div>
            
            {/* Floating Add Button (Bottom Right style or Top Right) */}
            <button 
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-10 right-10 bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50 group"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </button>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-w-[900px]">
            {Object.entries(columns).map(([columnId, col]) => (
              <div key={columnId} className="flex flex-col">
                {/* Column Title */}
                <h2 className="text-xl font-normal text-gray-300 mb-6 pl-1 flex items-center gap-3">
                    {col.title}
                    <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-full border border-gray-700">
                        {tasks.filter(t => t.status === columnId).length}
                    </span>
                </h2>
                
                {/* Drop Zone */}
                <Droppable droppableId={columnId}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="flex-1 min-h-[500px]"
                    >
                      {tasks
                        .filter((task) => task.status === columnId)
                        .map((task, index) => (
                          <TaskCard key={task._id} task={task} index={index} deleteTask={deleteTask} />
                        ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </main>

      {/* 🌑 Dark Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-[#1e1e1e] p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-light text-white">New Task</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            
            <form onSubmit={handleAddTask} className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Title</label>
                <input 
                  className="w-full p-3 bg-[#2a2a2a] border border-gray-600 rounded-lg text-white focus:border-blue-500 outline-none transition-colors placeholder-gray-500" 
                  placeholder="Task title..." 
                  value={newTask.title}
                  onChange={e => setNewTask({...newTask, title: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Description</label>
                <textarea 
                  className="w-full p-3 bg-[#2a2a2a] border border-gray-600 rounded-lg text-white focus:border-blue-500 outline-none transition-colors h-28 resize-none placeholder-gray-500" 
                  placeholder="Details..."
                  value={newTask.description}
                  onChange={e => setNewTask({...newTask, description: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Due Date</label>
                <input 
                  type="date"
                  className="w-full p-3 bg-[#2a2a2a] border border-gray-600 rounded-lg text-white outline-none focus:border-blue-500" 
                  value={newTask.due_date}
                  onChange={e => setNewTask({...newTask, due_date: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)} 
                    className="px-5 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                >
                    Cancel
                </button>
                <button 
                    type="submit" 
                    className="px-6 py-2.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20"
                >
                    Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;