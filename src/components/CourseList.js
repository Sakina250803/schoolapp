import { useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';

const CourseList = forwardRef(({ onEdit }, ref) => {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    }
  };

  useImperativeHandle(ref, () => ({ fetchCourses }));

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`);
      fetchCourses();
    } catch (err) {
      console.error('Error deleting course:', err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Duration</th>
          <th>Description</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {courses.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.name}</td>
            <td>{c.duration}</td>
            <td>{c.description}</td>
            <td>
              <button onClick={() => onEdit(c)}>Edit</button>
              <button onClick={() => handleDelete(c.id)} style={{ marginLeft: '10px' }}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
});

export default CourseList;
