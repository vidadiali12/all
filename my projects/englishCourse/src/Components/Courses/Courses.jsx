import { useNavigate } from 'react-router-dom';
import { courseData } from '../../Data/data';
import CourseCard from './CourseCard';
import './Courses.css';

const CoursesPage = () => {
    const navigate = useNavigate()
    const goRegister = () => {
        navigate('/register')
    }
    return (
        <div className="courses-page">
            <header className="courses-header">
                <h1>Explore Our Courses</h1>
                <p>Choose your level and start learning with expert teachers. Flexible schedules and affordable prices await!</p>
            </header>

            <section className="courses-grid">
                {courseData.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </section>

            <section className="call-to-action">
                <h2>Ready to Join?</h2>
                <button className="join-now-btn" onClick={goRegister}>Get Started</button>
            </section>
        </div>
    );
};

export default CoursesPage;
