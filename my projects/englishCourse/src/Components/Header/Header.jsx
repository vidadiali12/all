import React, { useEffect, useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import logo from '../../Images/Logo/logo-1.jpg'
import { CiLogin, CiLogout } from "react-icons/ci";
import { IoPersonAddOutline, IoPersonOutline } from "react-icons/io5";
import './Header.css'
import { myUsers } from '../../Data/data';

const Header = ({ token, setToken, exitAccount, setExitAccount, message, setMessage, isQuestion, setIsQuestion, text }) => {

    const navigate = useNavigate()

    const [isToken, setIsToken] = useState(false)
    const [userObj, setUserObj] = useState({})

    const goLogin = () => {
        navigate('/login')
    }
    const goRegister = () => {
        navigate('/register')
    }

    const goLogout = () => {
        setMessage("Hesabınızdan çıxmağa əminsiniz?");
        setIsQuestion(true);
        setExitAccount(true);
    }

    useEffect(() => {
        const user = myUsers.find(e => e.userName === text);
        if (user) setUserObj(user);
        else setUserObj({});
    }, [text])

    useEffect(() => {
        setIsToken(!!token);
    }, [token])

    return (
        <div className='menu'>
            <nav>
                <Link to={'/'}>
                    <img src={logo} alt="logo" />
                </Link>
                <ul>
                    <li>
                        <NavLink to={'/'}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to={'/courses'}>Courses</NavLink>
                    </li>
                    <li>
                        <NavLink to={'/news'}>News</NavLink>
                    </li>
                    <li>
                        <NavLink to={'/about'}>About</NavLink>
                    </li>
                    <li>
                        <NavLink to={'/contact'}>Contact</NavLink>
                    </li>
                </ul>
                {
                    !isToken ? <ul className='account-ul'>
                        <li>
                            <button onClick={goLogin}>
                                <CiLogin />
                                <span>Login</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={goRegister}>
                                <IoPersonAddOutline />
                                <span>Sign up</span>
                            </button>
                        </li>
                    </ul> :
                        <ul className='account-ul'>
                            <li>
                                <IoPersonOutline />
                                <span>My Account</span>
                                <ul>
                                    <li>
                                        <button onClick={goLogout}>
                                            <CiLogout className='account-icons' />
                                            <span>Çıxış</span>
                                        </button>
                                    </li>
                                    <li>
                                        <button>
                                            <IoPersonOutline className='account-icons' />
                                            <span>{userObj?.name} {userObj?.surname}</span>
                                        </button>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                }
            </nav>
        </div>
    )
}

export default Header
