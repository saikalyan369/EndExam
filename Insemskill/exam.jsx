import React, { useReducer } from 'react';

const initialStudents = [
  { id: 101, name: 'Alex', status: 'Unknown' },
  { id: 102, name: 'Sarah', status: 'Unknown' },
  { id: 103, name: 'Michael', status: 'Unknown' },
  { id: 104, name: 'Jessica', status: 'Unknown' },
];

const ACTION_TYPES = {
  MARK_PRESENT: 'MARK_PRESENT',
  MARK_ABSENT: 'MARK_ABSENT',
  RESET: 'RESET_ATTENDANCE',
};

const attendanceReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.MARK_PRESENT:
      return state.map(student =>
        student.id === action.payload.id 
          ? { ...student, status: 'Present' } 
          : student
      );
      
    case ACTION_TYPES.MARK_ABSENT:
      return state.map(student =>
        student.id === action.payload.id 
          ? { ...student, status: 'Absent' } 
          : student
      );

    case ACTION_TYPES.RESET:
      return state.map(student => ({ ...student, status: 'Unknown' }));
      
    default:
      return state;
  }
};

const AttendanceApp = () => {
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);

  const handleMark = (id, actionType) => {
    dispatch({
      type: actionType,
      payload: { id },
    });
  };

  const handleReset = () => {
    dispatch({ type: ACTION_TYPES.RESET });
  };

  const totalStudents = students.length;
  const presentCount = students.filter(s => s.status === 'Present').length;
  const absentCount = students.filter(s => s.status === 'Absent').length;
  const unknownCount = totalStudents - presentCount - absentCount;

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', fontFamily: 'Arial' }}>
      <h1>🗓️ Classroom Attendance Manager</h1>
      
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'flex-end' }}>
        <button 
          onClick={handleReset} 
          style={{ padding: '10px 20px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          🔄 Reset All
        </button>
      </div>
      
      <hr />

      <h2>Student Roster</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map((student) => (
          <li 
            key={student.id} 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '10px 0', 
              borderBottom: '1px solid #eee' 
            }}
          >
            <span style={{ fontWeight: 'bold', minWidth: '120px' }}>{student.name}</span>
            
            <span 
              style={{ 
                minWidth: '100px', 
                fontWeight: '600',
                color: student.status === 'Present' ? 'green' : 
                       student.status === 'Absent' ? 'red' : 'gray' 
              }}
            >
              {student.status}
            </span>
            
            <div>
              <button 
                onClick={() => handleMark(student.id, ACTION_TYPES.MARK_PRESENT)}
                disabled={student.status === 'Present'}
                style={{ marginRight: '8px', backgroundColor: 'lightgreen', border: '1px solid green', cursor: 'pointer' }}
              >
                Present
              </button>
              <button 
                onClick={() => handleMark(student.id, ACTION_TYPES.MARK_ABSENT)}
                disabled={student.status === 'Absent'}
                style={{ backgroundColor: 'salmon', border: '1px solid red', cursor: 'pointer' }}
              >
                Absent
              </button>
            </div>
          </li>
        ))}
      </ul>
      
      <hr style={{ marginTop: '20px' }}/>

      <h2>📊 Final Attendance Summary Table</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Category</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}>Count</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>Total Students</td>
            <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}>{totalStudents}</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid #ddd', padding: '8px', color: 'green', fontWeight: 'bold' }}>Present</td>
            <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center', color: 'green', fontWeight: 'bold' }}>{presentCount}</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid #ddd', padding: '8px', color: 'red', fontWeight: 'bold' }}>Absent</td>
            <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center', color: 'red', fontWeight: 'bold' }}>{absentCount}</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid #ddd', padding: '8px', color: 'gray' }}>Unknown/Pending</td>
            <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center', color: 'gray' }}>{unknownCount}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceApp;