import { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import { exportToCSV } from './utils/exportHelpers';
import './App.css';

const MOCK_DATA = [
  { id: 1, name: 'Alice Johnson', email: 'alice.j@example.com', age: 21 },
  { id: 2, name: 'Bob Smith', email: 'bob.smith@example.com', age: 23 },
  { id: 3, name: 'Charlie Davis', email: 'charlie.d@example.com', age: 20 },
];

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(MOCK_DATA);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      setStudents(prev =>
        prev.map(s => s.id === editingStudent.id ? { ...studentData, id: editingStudent.id } : s)
      );
      setEditingStudent(null);
    } else {
      setStudents(prev => [...prev, { ...studentData, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
      if (editingStudent?.id === id) setEditingStudent(null);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading student records...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management</h1>
        <button
          onClick={() => exportToCSV(students)}
          className="btn-export"
        >
          Download Excel (CSV)
        </button>
      </header>

      <StudentForm
        onSubmit={handleSaveStudent}
        editingStudent={editingStudent}
        onCancel={() => setEditingStudent(null)}
      />

      <StudentTable
        students={students}
        onEdit={setEditingStudent}
        onDelete={handleDelete}
      />
    </div>
  );
}