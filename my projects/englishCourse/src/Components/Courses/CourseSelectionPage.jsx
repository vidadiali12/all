import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseData } from '../../Data/data';
import './CourseSelectionPage.css';

const CourseSelectionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedDays, setSelectedDays] = useState('');
  const [price, setPrice] = useState(0);

  const course = courseData.find(c => String(c.id) === String(id));

  useEffect(() => {
    if (!course) {
      navigate('/not-found');
    }
  }, [course, navigate]);

  useEffect(() => {
    if (selectedMonth && selectedDays && course) {
      const total = course.amount * Number(selectedMonth) * Number(selectedDays);
      setPrice(total);
    }
  }, [selectedMonth, selectedDays, course]);

  const handleSubmit = () => {
    if (!selectedMonth || !selectedDays) {
      alert('Zəhmət olmasa seçimləri tamamlayın.');
      return;
    }

    const storedData = localStorage.getItem('mySelectedCourses');
    const parsedData = storedData ? JSON.parse(storedData) : [];

    const newEntry = {
      id: parsedData.length,  
      courseId: course.id,
      level: course.levelName,
      month: selectedMonth,
      dayInWeek: selectedDays,
      total: price,
    };

    parsedData.push(newEntry);
    localStorage.setItem('mySelectedCourses', JSON.stringify(parsedData));
    alert('Seçiminiz yadda saxlanıldı!');
  };

  if (!course) return null;

  return (
    <div className="course-selection-page">
      <div className="level-sidebar">
        <h2>Səviyyələr</h2>
        <ul>
          {courseData.map(c => (
            <li
              key={c.id}
              onClick={() => navigate(`/courses/${c.id}`)}
              className={String(id) === String(c.id) ? 'active' : ''}
            >
              {c.levelName}
            </li>
          ))}
        </ul>
      </div>

      <div className="course-info">
        <h2>{course.name}</h2>
        <p><strong>Müəllimlər:</strong> {course.teachers.join(', ')}</p>

        <div className="form-group">
          <label>Ay seçin:</label>
          <select value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
            <option value="">Seçin</option>
            {course.month.map((m, idx) => (
              <option key={idx} value={m}>{m} ay</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Həftədə neçə gün:</label>
          <select value={selectedDays} onChange={e => setSelectedDays(e.target.value)}>
            <option value="">Seçin</option>
            {course.dayInWeek.map((d, idx) => (
              <option key={idx} value={d}>{d} gün</option>
            ))}
          </select>
        </div>

        {price > 0 && (
          <div className="price-display">
            Ümumi qiymət: <strong>{price} ₼</strong>
          </div>
        )}

        <button className="submit-btn" onClick={handleSubmit}>Təsdiqlə</button>
      </div>
    </div>
  );
};

export default CourseSelectionPage;
