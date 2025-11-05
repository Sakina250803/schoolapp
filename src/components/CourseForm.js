import { useState, useEffect } from 'react';
import axios from 'axios';

const CourseForm = ({ fetchCourses, selectedCourse, clearSelection }) => {
  const [course, setCourse] = useState({
    name: '',
    duration: '',
    description: '',
  });

  // Populate form when editing
  useEffect(() => {
    if (selectedCourse) {
      setCourse({
        name: selectedCourse.name,
        duration: selectedCourse.duration,
        description: selectedCourse.description,
      });
    }
  }, [selectedCourse]);

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedCourse) {
        // Update course
        await axios.put(`http://localhost:5000/api/courses/${selectedCourse.id}`, course);
        alert('Course updated successfully!');
      } else {
        // Add new course
        await axios.post('http://localhost:5000/api/courses', course);
        alert('Course added successfully!');
      }

      setCourse({ name: '', duration: '', description: '' });
      clearSelection();
      fetchCourses();
    } catch (err) {
      console.error(err);
      alert('Error saving course');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        name="name"
        placeholder="Course Name"
        value={course.name}
        onChange={handleChange}
        required
      />
      <input
        name="duration"
        placeholder="Duration"
        value={course.duration}
        onChange={handleChange}
      />
      <input
        name="description"
        placeholder="Description"
        value={course.description}
        onChange={handleChange}
      />
      <button type="submit">{selectedCourse ? 'Update Course' : 'Add Course'}</button>
      {selectedCourse && (
        <button type="button" onClick={clearSelection} style={{ marginLeft: '10px' }}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default CourseForm;
