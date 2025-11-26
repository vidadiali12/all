

import './App.css'
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Modal from './Components/Modals/Modal';
import Home from './Components/Home/Home';
import Header from './Components/Header/Header';
import Login from './Components/Login/Login'
import Register from './Components/Register/Register'
import Courses from './Components/Courses/Courses';
import CryptoJS from 'crypto-js';
import News from './Components/News/News';
import NewsDetailPage from './Components/News/NewsDetailPage';
import CourseSelectionPage from './Components/Courses/CourseSelectionPage';
import Footer from './Components/Footer/Footer';
import AboutPage from './Components/About/AboutPage';

function App() {

  const location = useLocation()
  const noNavbar = location.pathname === '/login' || location.pathname === '/register'

  const [token, setToken] = useState(localStorage.getItem("myUserCourseToken"));
  const [exitAccount, setExitAccount] = useState(false);
  const [message, setMessage] = useState('');
  const [answer, setAnswer] = useState(null);
  const [isQuestion, setIsQuestion] = useState(null);

  // localStorage dəyişəndə tokeni yenilə
  const [text, setText] = useState('')

  useEffect(() => {
    const existingToken = localStorage.getItem("myUserCourseToken");
    if (existingToken) {
      setToken(existingToken);
      const bytes = CryptoJS.AES.decrypt(existingToken, "key2");
      const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
      setText(decryptedText);
    }
  }, []);

  useEffect(() => {
    if (token) {
      try {
        const bytes = CryptoJS.AES.decrypt(token, "key2");
        setText(bytes.toString(CryptoJS.enc.Utf8));
      } catch (error) {
        console.error("Decrypt xətası:", error);
        setText('');
      }
    } else {
      setText('');
    }
  }, [token]);

  useEffect(() => {
    const checkToken = () => {
      const updatedToken = localStorage.getItem("myUserCourseToken");
      setToken(updatedToken);

      try {
        const bytes = CryptoJS.AES.decrypt(updatedToken, "key2");
        setText(bytes.toString(CryptoJS.enc.Utf8));
      } catch (e) {
        setText('');
      }
    };

    window.addEventListener("storage", checkToken);

    return () => {
      window.removeEventListener("storage", checkToken);
    };
  }, []);


  useEffect(() => {
    if (answer === null) return;

    if (answer) {
      localStorage.removeItem('myUserCourseToken');
      setToken(null);
    }

    setExitAccount(false); // Modal bağlansın
    setAnswer(false); // Cavab sıfırlansın

  }, [answer]);


  return (
    <div className='main-element'>
      {!noNavbar && <Header token={token} setToken={setToken}
        exitAccount={exitAccount} setExitAccount={setExitAccount}
        message={message} setMessage={setMessage}
        isQuestion={isQuestion} setIsQuestion={setIsQuestion} text={text} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:id' element={<CourseSelectionPage />} />
        <Route path='/news' element={<News />} />
        <Route path="/news/:id" element={<NewsDetailPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path="/register" element={<Register />} />
        {!token ? (
          <>
            <Route path="/login" element={<Login setToken={setToken}
              message={message} setMessage={setMessage}
              answer={answer} setAnswer={setAnswer}
              exitAccount={exitAccount} setExitAccount={setExitAccount}
              isQuestion={isQuestion} setIsQuestion={setIsQuestion} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <>
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>

      {!noNavbar && <Footer />}

      {exitAccount && (
        <Modal
          message={message}
          setMessage={setMessage}
          answer={answer}
          setAnswer={setAnswer}
          exitAccount={exitAccount}
          setExitAccount={setExitAccount}
          isQuestion={isQuestion}
          setIsQuestion={setIsQuestion}
        />
      )}
    </div>
  )
}

export default App
