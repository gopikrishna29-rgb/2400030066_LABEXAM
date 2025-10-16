import React, { useState } from "react";

const AttendanceTracker = () => {
  const students = ["Alice", "Bob", "Charlie", "David"];
  const [presentCount, setPresentCount] = useState(0);
  const [attendance, setAttendance] = useState(
    students.reduce((acc, student) => ({ ...acc, [student]: false }), {})
  );

  const handleCheckboxChange = (student) => {
    const isNowPresent = !attendance[student];
    setAttendance({ ...attendance, [student]: isNowPresent });
    setPresentCount((prev) => prev + (isNowPresent ? 1 : -1));
  };

  return (
    <div>
      <h2>Attendance Tracker</h2>
      <ul>
        {students.map((student) => (
          <li key={student}>
            <label>
              <input
                type="checkbox"
                checked={attendance[student]}
                onChange={() => handleCheckboxChange(student)}
              />
              {student}
            </label>
          </li>
        ))}
      </ul>
      <p>Total Present: {presentCount}</p>
    </div>
  );
};

export default AttendanceTracker;
