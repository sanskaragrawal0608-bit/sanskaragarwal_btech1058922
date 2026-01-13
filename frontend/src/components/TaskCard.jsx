import React from "react";
import { Draggable } from "@hello-pangea/dnd";

const TaskCard = ({ task, index, deleteTask }) => {
  // exact color matching based on the image
  const statusStyles = {
    "pending": "bg-red-900/40 border-l-4 border-red-500", // Dark Reddish
    "in-progress": "bg-yellow-700/40 border-l-4 border-yellow-500", // Dark Yellowish
    "completed": "bg-green-900/40 border-l-4 border-green-500" // Dark Greenish
  };

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            p-4 mb-4 rounded-lg shadow-lg backdrop-blur-sm border border-white/5
            ${statusStyles[task.status] || "bg-gray-800"}
            text-white transition-all duration-200 hover:scale-[1.02]
            ${snapshot.isDragging ? "shadow-2xl ring-2 ring-blue-500" : ""}
          `}
        >
          {/* Header: Title + Icons */}
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg tracking-wide text-gray-100">
              {task.title}
            </h3>
            <div className="flex gap-2">
              <button className="text-gray-400 hover:text-white transition-colors">
                {/* Edit Icon (Pencil) */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                </svg>
              </button>
              <button 
                onClick={() => deleteTask(task._id)}
                className="text-gray-400 hover:text-red-400 transition-colors"
              >
                {/* Delete Icon (Trash) */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Description */}
          <p className="text-sm text-gray-300 mb-4 font-light leading-relaxed">
            {task.description}
          </p>
          
          {/* Footer: Date & Avatar */}
          <div className="flex justify-between items-end border-t border-white/10 pt-3 mt-2">
            <div className="text-xs text-gray-400 font-medium">
              Due: <span className="text-gray-200">{task.due_date ? new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : "No Date"}</span>
            </div>
            
            {/* User Avatar (Circle Image) */}
            <div className="h-8 w-8 rounded-full bg-gray-600 border-2 border-gray-500 overflow-hidden">
                <img src="https://i.pravatar.cc/150" alt="User" className="h-full w-full object-cover opacity-90" />
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;