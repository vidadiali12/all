import { NavLink} from 'react-router-dom'
import './Navbar.css'


const Navbar = (props) => {
    const { content } = props

    return (
        <>
            <div className='menu-bar'>
                <ul>
                    <li>
                        <NavLink to={'/home'}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to={'/about'}>About</NavLink>
                    </li>
                    <li>
                        <NavLink to={'/register'}>Sign up</NavLink>
                    </li>
                    <li>
                        <NavLink to={'/'}>Sign in</NavLink>
                    </li>
                </ul>
            </div>
            <div>
                {content}
            </div>
        </>
    )
}

export default Navbar