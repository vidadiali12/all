

import './App.css'
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Modal from './Components/Modals/Modal';
import Home from './Components/Home/Home';
import Header from './Components/Header/Header';
import Login from './Components/Login/Login'
import Register from './Components/Register/Register'
import Summary from './Components/Home/Summary/Summary';
import Accounts from './Components/Home/Accounts/Accounts';
import AccountsType from './Components/Home/AccountsType/AccountsType';

function App() {

  const location = useLocation()
  const noNavbar = location.pathname === '/login' || location.pathname === '/register'

  const [token, setToken] = useState(localStorage.getItem("myUserToken"));
  const [exitAccount, setExitAccount] = useState(false);
  const [message, setMessage] = useState('');
  const [answer, setAnswer] = useState(null);
  const [isQuestion, setIsQuestion] = useState(null);
  const [showRegister, setShowRegister] = useState(null);

  // localStorage dəyişəndə tokeni yenilə
  useEffect(() => {
    const checkToken = () => {
      setToken(localStorage.getItem("myUserToken"));
    };

    window.addEventListener("storage", checkToken); // Başqa tabda login/logout olsa belə işləyir

    return () => {
      window.removeEventListener("storage", checkToken);
    };
  }, []);

  useEffect(() => {
    if (answer === null) return;

    if (answer) {
      localStorage.removeItem('myUserToken');
      setToken(null);
    }

    setExitAccount(false); // Modal bağlansın
    setAnswer(false); // Cavab sıfırlansın

  }, [answer]);


  return (
    <div className='main-element'>
      {!noNavbar && <Header exitAccount={exitAccount} setExitAccount={setExitAccount}
        message={message} setMessage={setMessage}
        isQuestion={isQuestion} setIsQuestion={setIsQuestion} />}

      <Routes>
        {!token ? (
          <>
            <Route path="/login" element={<Login setToken={setToken}
              message={message} setMessage={setMessage}
              exitAccount={exitAccount} setExitAccount={setExitAccount}
              isQuestion={isQuestion} setIsQuestion={setIsQuestion} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Home />} />
            <Route path='/summary' element={<Summary />} />
            <Route path='/accounts-type' element={<AccountsType />} />
            <Route path='/accounts' element={<Accounts showRegister={showRegister} setShowRegister={setShowRegister} />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>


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

      {token && showRegister && (
        <Register showRegister={showRegister} setShowRegister={setShowRegister} />
      )}
    </div>
  )
}

export default App
