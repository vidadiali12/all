import { useNavigate } from 'react-router-dom';
import logo from '../../Images/Logos/logo.png'
import { mainUsers } from '../Data/Data';
import './Login.css'
import CryptoJS from "crypto-js";

const Login = ({ setToken, message, setMessage, exitAccount, setExitAccount, isQuestion, setIsQuestion }) => {

    const navigate = useNavigate()

    const login = (f) => {
        f.preventDefault()

        let userCount = 0;

        const myData = mainUsers

        let username = document.getElementById('username').value,
            password = document.getElementById('password').value

        if (username.trim() === "" || password.trim() === "") {
            setMessage("İstifadəçi adı və ya parol boş qala bilməz");
            setIsQuestion(false);
            setExitAccount(true);
        }
        else {
            if (!myData) return
            else {
                myData.forEach((e) => {
                    if (e.userName === username.trim() && e.password === password.trim()) {
                        const ciphertext = CryptoJS.AES.encrypt(`${e.userName}`, "key").toString();
                        localStorage.setItem("myUserToken", ciphertext);
                        setToken(ciphertext);
                        navigate("/")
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
    }

    return (
        <div className='login-form'>
            <form action="">
                <div className='login-inform'>
                    <img src={logo} alt="logo" />
                    <span>
                        Növbətçi sisteminə giriş
                    </span>
                </div>
                <label htmlFor="username">
                    <span>İstifadəçi adı</span>
                    <input type="text" name='username' id='username' />
                </label>

                <label htmlFor="password">
                    <span>Parol</span>
                    <input type="password" name='password' id='password' />
                </label>

                <button onClick={login}>Daxil ol</button>
            </form>

        </div>
    )
}

export default Login