import { Link } from 'react-router-dom'
import mainImg from '../../Images/Photos/main.jpg'
import './FirstElement.css'

const FirstElement = () => {
    return (
        <div className="first-element">
            <img src={mainImg} alt="main-img" />
            <div className='image-cover'></div>
            <div className='buttons-box'>
                <button>
                    <Link to={'/register'}>
                        Join Us
                    </Link>
                </button>
                <button>
                    <Link to={'/courses'}>
                       Learn more
                    </Link>
                </button>
            </div>
        </div>
    )
}

export default FirstElement