import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';

const MarksheetList = forwardRef(({ onEdit }, ref) => {
  const [marksheets, setMarksheets] = useState([]);

  const fetchMarksheets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/marksheets');
      setMarksheets(res.data);
    } catch (error) {
      console.error(error);
      alert('Error fetching marksheets');
    }
  };

  const deleteMarksheet = async (id) => {
    if (!window.confirm('Are you sure you want to delete this marksheet?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/marksheets/${id}`);
      fetchMarksheets();
    } catch (error) {
      console.error(error);
      alert('Error deleting marksheet');
    }
  };

  useEffect(() => {
    fetchMarksheets();
  }, []);

  useImperativeHandle(ref, () => ({
    fetchMarksheets,
  }));

  return (
    <div>
      <h3>Marksheet List</h3>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#0B2447', color: 'white' }}>
          <tr>
            <th>ID</th>
            <th>Student ID</th>
            <th>Course ID</th>
            <th>Marks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {marksheets.map((m) => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.student_id}</td>
              <td>{m.course_id}</td>
              <td>{m.marks}</td>
              <td>
                <button onClick={() => onEdit(m)}>Edit</button>{' '}
                <button onClick={() => deleteMarksheet(m.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {marksheets.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '10px' }}>
                No marksheets found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
});

export default MarksheetList;
