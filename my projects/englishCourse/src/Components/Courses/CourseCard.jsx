import { useNavigate } from "react-router-dom";

const CourseCard = ({ course }) => {
    const navigate = useNavigate()

    const goNavigate =(course)=>{
        navigate(`/courses/${course.id}`)
    }
    return (
        <div className="course-card">
            <div className="course-tag">{course.levelName}</div>
            <h3 className="course-title">{course.name}</h3>
            <p className="course-teachers">
                <strong>Teachers:</strong> {course.teachers.join(', ')}
            </p>
            <div className="course-meta">
                <div><strong>Duration:</strong> {course.month.join(', ')} months</div>
                <div><strong>Days/Week:</strong> {course.dayInWeek.join(', ')}</div>
            </div>
            <p className="course-description">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptas, cumque.
            </p>
            <div className="course-footer">
                <span className="course-price">{course.amount} ₼</span>
                <button className="join-btn" onClick={() => goNavigate(course)}>Join</button>
            </div>
        </div>
    );
};

export default CourseCard;
