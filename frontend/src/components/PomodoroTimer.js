import React, { useState, useEffect } from "react";

const PomodoroTimer = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
    const [isRunning, setIsRunning] = useState(false);
    const [isBreak, setIsBreak] = useState(false); // Track if it's a break period

    useEffect(() => {
        let timer;
        if (isRunning) {
            timer = setInterval(() => {
                setTimeLeft((prevTime) => {
                    if (prevTime > 0) {
                        return prevTime - 1;
                    } else {
                        // Timer is finished
                        clearInterval(timer);
                        if (isBreak) {
                            alert("Break time is done! Let's get back to work.");
                            setTimeLeft(25 * 60); // Switch back to work
                        } else {
                            alert("Work is done! Rest, rest, rest!");
                            setTimeLeft(5 * 60); // Switch to break
                        }
                        setIsBreak(!isBreak); // Toggle between work and break
                        setIsRunning(false); // Pause timer automatically
                        return 0;
                    }
                });
            }, 1000);
        }
        return () => clearInterval(timer); // Cleanup on unmount
    }, [isRunning, isBreak]);

    const toggleTimer = () => setIsRunning(!isRunning);

    const resetTimer = () => {
        setTimeLeft(25 * 60);
        setIsRunning(false);
        setIsBreak(false);
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    };

    // Calculate the percentage of time left for the circle animation
    const percentageLeft = (timeLeft / (isBreak ? 5 * 60 : 25 * 60)) * 100;

    return (
        <div className="pomodoro-timer">
            <h2>{isBreak ? "Break Time" : "Work Time"}</h2>
            <div className="circle">
                <svg width="120" height="120">
                    <circle
                        cx="60"
                        cy="60"
                        r="50"
                        stroke="#1aac83"
                        strokeWidth="8"
                        fill="none"
                        style={{
                            strokeDasharray: 314, // Circumference of the circle (2 * Math.PI * r)
                            strokeDashoffset: (314 * (100 - percentageLeft)) / 100, // Adjust offset based on percentage
                            transition: "stroke-dashoffset 1s linear",
                        }}
                    />
                </svg>
            </div>
            <p>{formatTime(timeLeft)}</p>
            <button onClick={toggleTimer}>{isRunning ? "Pause" : "Start"}</button>
            <button onClick={resetTimer}>Reset</button>
        </div>
    );
};

export default PomodoroTimer;
