import { useEffect, useState } from "react";
import { useTaskContext } from "../hooks/useTaskContext";
// COMPONENTS
import ShowList from "../components/ShowList";
import PomodoroTimer from "../components/PomodoroTimer";
import TaskForm from "../components/TaskForm";

const Home = () => {
    // const [tasks, setTasks] = useState(null);

    const { tasks, dispatch } = useTaskContext();

    useEffect(() => {
        const fetchTasks = async () => {
            const response = await fetch('/api/tasks');
            const json = await response.json();

            if (response.ok) {
                dispatch({ type: 'SET_TASKS', payload: json })
            }
        };

        fetchTasks();
    }, []);


    return (
        <div className="home">
            <div className="tasks">
                {tasks && <ShowList tasks={tasks} />}
            </div>

            <div className="container">
                <PomodoroTimer />
                <TaskForm />
            </div>
        </div>
    );
};

export default Home;
