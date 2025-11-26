import { useNavigate } from 'react-router-dom';
import logo from '../../Images/Logo/logo-1.jpg'
import './Login.css'
import CryptoJS from "crypto-js";

const Login = ({ setToken, message, setMessage, exitAccount, setExitAccount, isQuestion, setIsQuestion }) => {

    const navigate = useNavigate()

    const login = (f) => {
        let userCount = 0;
        f.preventDefault()
        const myData = JSON.parse(localStorage.getItem('myData'))
        let username = document.getElementById('username').value,
            password = document.getElementById('password').value

        if (username.trim() === "" || password.trim() === "") {
            setMessage("İstifadəçi adı və ya parol boş qala bilməz");
            setIsQuestion(false);
            setExitAccount(true);
        }
        else {
            if (!myData) return
            myData.forEach((e) => {
                if (e.userName === username.trim() && e.password === password.trim()) {
                    const secretKey = "key2";
                    const ciphertext = CryptoJS.AES.encrypt(`${e.userName}`, secretKey).toString();
                    localStorage.setItem("myUserCourseToken", ciphertext);
                    setToken(ciphertext);
                    navigate('/')
                    username = ""
                    password = ""
                }
                else {
                    userCount++;
                }
            })
            if (userCount === myData.length) {
                setMessage("Belə bir istifadəçi mövcud deyil");
                setIsQuestion(false);
                setExitAccount(true);
            }
        }
    }

    return (
        <div className='login-form'>
            <form action="">
                <div className='login-inform'>
                    <img src={logo} alt="logo" />
                    <span>
                        Login to Course
                    </span>
                </div>
                <label htmlFor="username">
                    <span>Username</span>
                    <input type="text" name='username' id='username' />
                </label>

                <label htmlFor="password">
                    <span>Password</span>
                    <input type="password" name='password' id='password' />
                </label>

                <button onClick={login}>Login</button>
            </form>

        </div>
    )
}

export default Login