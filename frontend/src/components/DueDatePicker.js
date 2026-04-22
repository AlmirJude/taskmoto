import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const DueDatePicker = ({ onDateChange }) => {
    const [selectedDate, setSelectedDate] = useState(null);

    const handleDateChange = (date) => {
        setSelectedDate(date);
        if (onDateChange) {
            onDateChange(date); // Call the parent function with the selected date
        }
    };

    return (
        <div style={{ margin: '20px', textAlign: 'center' }}>
            <h3>Select Due Date</h3>
            <DatePicker
                selected={selectedDate}
                onChange={handleDateChange}
                inline // Displays the date picker inline like a calendar
            />
            {selectedDate && (
                <p>
                    Selected Date: <strong>{selectedDate.toDateString()}</strong>
                </p>
            )}
        </div>
    );
};

export default DueDatePicker;
