import './Header.css'
import logo from '../../Images/Logos/logo.png';
import { NavLink, Link } from 'react-router-dom';
import { IoPersonOutline } from "react-icons/io5";
import { CiLogout } from "react-icons/ci";
import { AiFillCaretDown } from 'react-icons/ai';
import { mainUsers } from '../Data/Data';
import CryptoJS from "crypto-js";

import { MdDashboard } from "react-icons/md";
import { FaBuilding } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { AiOutlineHistory } from "react-icons/ai";
import { RiFileHistoryLine } from "react-icons/ri";
import { BsCheck2Circle } from "react-icons/bs";
import { BiBarChart } from "react-icons/bi";
import { AiFillHome } from 'react-icons/ai';
import { FaUserCircle, FaUsers, FaMedal } from 'react-icons/fa';

const Header = ({exitAccount, setExitAccount, message, setMessage, isQuestion, setIsQuestion }) => {

    const goLogout = () => {
        setMessage("Hesabınızdan çıxmağa əminsiniz?");
        setIsQuestion(true);
        setExitAccount(true); // Modalı göstər
    }

    const tokenU = localStorage.getItem("myUserToken");
    let text = "";

    if (tokenU) {
        const bytes = CryptoJS.AES.decrypt(tokenU, "key");
        text = bytes.toString(CryptoJS.enc.Utf8);
    }

    const user = mainUsers.find((e) => e.userName === text);

    return (
        <div className='header'>
            <ul className='ul-up'>
                <li>
                    <Link to="/">
                        <img src={logo} alt="logo of duty system" />
                        <span>Növbətçi Sistemi</span>
                    </Link>
                </li>
                <li>
                    <IoPersonOutline className='user-icon' />
                    <span>{user ? `${user.rank} ${user.name} ${user.surname}` : ""}</span>
                    <AiFillCaretDown style={{ fontSize: 15, color: 'black' }} />
                    <ul>
                        <li>
                            <button>
                                <IoPersonOutline className='account-icons' />
                                <span>Redaktə et</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={goLogout}>
                                <CiLogout className='account-icons' />
                                <span>Logout</span>
                            </button>
                        </li>
                    </ul>
                </li>
            </ul>
            <ul className='ul-down'>
                <li>
                    <NavLink to="/">
                        <AiFillHome className='menu-icon' /> Ana Səhifə
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/summary">
                        <MdDashboard className='menu-icon' /> Xülasə
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/departments">
                        <FaBuilding className='menu-icon' /> İdarələr
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/accounts">
                        <FaUser className='menu-icon' /> Hesablar
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/history-panel">
                        <AiOutlineHistory className='menu-icon' /> Tarixçə Paneli
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/operation-history">
                        <RiFileHistoryLine className='menu-icon' /> Əməliyyat Tarixçəsi
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/tasks-done">
                        <BsCheck2Circle className='menu-icon' /> Görülən İşlər
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/statistics">
                        <BiBarChart className='menu-icon' /> Statistika
                    </NavLink>
                </li>
                {
                    user?.userName === "admin" ? <>
                        <li>
                            <NavLink to="/accounts-type">
                                <FaUserCircle className='menu-icon' /> Hesab Növləri
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/duties">
                                <FaUsers className='menu-icon' /> Növbətçilər
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/ranks">
                                <FaMedal className='menu-icon' /> Rütbələr
                            </NavLink>
                        </li>
                    </> : null
                }
            </ul>
        </div>
    );
}

export default Header;
