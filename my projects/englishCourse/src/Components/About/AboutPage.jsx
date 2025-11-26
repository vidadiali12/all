import React from 'react';
import { courseData, teachers, newsData } from '../../Data/data';
import './AboutPage.css';

const AboutPage = () => {
    const firstCourse = courseData[0];

    return (
        <div className="about-page">
            <h1>About Our Project</h1>

            <section className="about-section">
                <h2>Our Mission</h2>
                <p>
                    Our project is dedicated to advancing English language skills within the military community. We believe that mastering English opens new doors for professional development and international cooperation. Our courses are designed to help learners at all levels build confidence and fluency in English.
                </p>
            </section>

            <section className="subscription-info">
                <p>
                    Join us today and enjoy exclusive discounts on all courses. Subscribe to our newsletter and receive instant updates on new courses, news, and special offers directly to your email.
                </p>
            </section>

            <section className="about-section">
                <h2>Courses</h2>
                <h3>{firstCourse.levelName} - {firstCourse.name}</h3>
                <p>
                    We offer flexible courses ranging from {firstCourse.month.join(', ')} months, with classes held {firstCourse.dayInWeek.join(' or ')} days a week. Our structured approach ensures steady progress and practical language usage.
                </p>
            </section>

            <section className="about-section">
                <h2>Teachers</h2>
                <p>
                    Our lead instructor, {teachers[0].nameOfTeacher}, brings extensive experience and passion for teaching English. Alongside, our team of dedicated teachers works together to provide quality education and personalized support.
                </p>

                <p className="teachers-list-label">Teachers:</p>
                <div className="teachers-grid">
                    {teachers.map((teacher) => (
                        <div key={teacher.id} className="teacher-name">
                            {teacher.nameOfTeacher}
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-section">
                <h2>Latest News</h2>
                <div className="news-list">
                    {newsData.slice(0, 3).map(news => (
                        <div key={news.id} className="news-item">
                            <h4>{news.name}</h4>
                            <p>{news.paragraph}</p>
                            <small>{news.date}</small>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
