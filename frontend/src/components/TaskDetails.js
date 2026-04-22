import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

const TaskDetails = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchTasks = async () => {
            const response = await fetch('/api/tasks');
            const data = await response.json();
            setTasks(data);
        };

        // fetchTasks();
    }, []);

    // Handle task deletion
    const handleDelete = async (taskId) => {
        try {
            const response = await fetch(`/api/tasks/${taskId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                // Remove the deleted task from the list
                setTasks(tasks.filter(task => task._id !== taskId));
                
            } else {
                console.error('Failed to delete task');
            }
        } catch (err) {
            console.error('Error deleting task:', err);
        }
    };

    // TaskDetails component
    const TaskDetails = ({ task }) => {
        const formattedCreatedAt = task.createdAt ? format(new Date(task.createdAt), 'MMMM dd, yyyy') : 'No Date';
        const formattedDueDate = task.dueDate ? format(new Date(task.dueDate), 'MMMM dd, yyyy') : 'No Due Date';

        return (
            <div className="task-details">
                <h4>{task.title}</h4>
                <p>
                    {task.status === "Pending" && <span className="status-circle"></span>}
                    {task.status}
                </p>
                <p><strong>Created At:</strong> {formattedCreatedAt}</p>
                <p><strong>Due Date:</strong> {formattedDueDate}</p>

                {/* Delete Button */}
                <button onClick={() => handleDelete(task._id)} className="delete-btn">
                    Delete
                </button>
            </div>
        );
    };

    return (
        <div>
            {tasks.map((task) => (
                <TaskDetails key={task._id} task={task} />
            ))}
        </div>
    );
};

export default TaskDetails;
