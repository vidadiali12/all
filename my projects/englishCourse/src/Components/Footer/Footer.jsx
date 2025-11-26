import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';
import logo from '../../Images/Logo/logo-1.jpg'
import { teachers } from '../../Data/data';
import './Footer.css';

const Footer = () => {
    const projectSocials = {
        instagram: 'https://instagram.com/yourproject',
        facebook: 'https://facebook.com/yourproject',
        twitter: 'https://twitter.com/yourproject',
    };

    return (
        <footer className="footer">
            <div className="footer-shape"></div>
            <div className="footer-container">
                <div className="footer-left">
                    <img src={logo} alt="Site Logo" className="footer-logo" />
                    <p>© 2025 YourProjectName. Bütün hüquqlar qorunur.</p>
                    <h3>Layihə Sosial Şəbəkələri</h3>
                    <div className="social-icons">
                        <a href={projectSocials.instagram} target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                        </a>
                        <a href={projectSocials.facebook} target="_blank" rel="noopener noreferrer">
                            <FaFacebookF />
                        </a>
                        <a href={projectSocials.twitter} target="_blank" rel="noopener noreferrer">
                            <FaTwitter />
                        </a>
                    </div>
                </div>

                <div className="footer-right">
                    <h3>Müəllimlər</h3>
                    {teachers.map(teacher => (
                        <div key={teacher.id} className="teacher-section">
                            <p className="teacher-name">{teacher.nameOfTeacher}</p>
                            <div className="social-icons teacher-social-icons">
                                <a href={`https://instagram.com/${teacher.nameOfTeacher.toLowerCase().replace(/\s+/g, '')}`} target="_blank" rel="noopener noreferrer">
                                    <FaInstagram />
                                </a>
                                <a href={`https://facebook.com/${teacher.nameOfTeacher.toLowerCase().replace(/\s+/g, '')}`} target="_blank" rel="noopener noreferrer">
                                    <FaFacebookF />
                                </a>
                                <a href={`https://twitter.com/${teacher.nameOfTeacher.toLowerCase().replace(/\s+/g, '')}`} target="_blank" rel="noopener noreferrer">
                                    <FaTwitter />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
