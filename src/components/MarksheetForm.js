import { useState, useEffect } from 'react';
import axios from 'axios';

function MarksheetForm({ fetchMarksheets, selectedMarksheet, clearSelection }) {
  const [marksheet, setMarksheet] = useState({
    student_id: '',
    course_id: '',
    marks: '',
  });

  useEffect(() => {
    if (selectedMarksheet) {
      setMarksheet(selectedMarksheet);
    } else {
      setMarksheet({ student_id: '', course_id: '', marks: '' });
    }
  }, [selectedMarksheet]);

  const handleChange = (e) => {
    setMarksheet({ ...marksheet, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (marksheet.id) {
        await axios.put(`http://localhost:5000/api/marksheets/${marksheet.id}`, marksheet);
        alert('Marksheet updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/marksheets', marksheet);
        alert('Marksheet added successfully!');
      }
      setMarksheet({ student_id: '', course_id: '', marks: '' });
      clearSelection();
      fetchMarksheets();
    } catch (error) {
      console.error(error);
      alert('Error saving marksheet');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="number"
        name="student_id"
        placeholder="Student ID"
        value={marksheet.student_id}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="course_id"
        placeholder="Course ID"
        value={marksheet.course_id}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="marks"
        placeholder="Marks"
        value={marksheet.marks}
        onChange={handleChange}
        required
      />
      <button type="submit">{marksheet.id ? 'Update Marksheet' : 'Add Marksheet'}</button>
      {marksheet.id && (
        <button type="button" onClick={clearSelection} style={{ marginLeft: '10px' }}>
          Cancel Edit
        </button>
      )}
    </form>
  );
}

export default MarksheetForm;
