import { useState } from "react";
import DueDatePicker from "../components/DueDatePicker"
// import { set } from "react-datepicker/dist/date_utils";
import { useTaskContext } from "../hooks/useTaskContext";

const TaskList = () => {
    const { dispatch } = useTaskContext();
    const [title, setTitle] = useState('');
    const [date, setDate] = useState(null)
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Example of form submission logic
        const task = {
            title,
            dueDate: date,
        };

        const response = await fetch('/api/tasks', {
            method: 'POST',
            body: JSON.stringify(task),
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const json = await response.json()

        if (!response.ok) {
            setError(json.error)
        }
        if (response.ok) {
            setTitle('');
            setDate(null);
            setError(null)
            console.log('new task added', json)
            dispatch({ type: 'CREATE_TASKS', payload: json })
        }

    };

    return (
        <form className="create" onSubmit={handleSubmit}>
            <h3>Add a New Task</h3>

            {/* Task Title Input */}
            <label htmlFor="taskTitle">Task Title</label>
            <input
                id="taskTitle"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
                required
                style={{ marginBottom: '20px', display: 'block', width: '100%' }}
            />

            {/* Due Date Picker */}
            <label>Due Date</label>
            <DueDatePicker onDateChange={(selectedDate) => setDate(selectedDate)} />

            {/* Submit Button */}
            <button
                type="submit"
                style={{
                    padding: '10px 10px',
                    backgroundColor: '#007BFF',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                }}
            >
                Add Task
            </button>
        </form>
    );
};

export default TaskList