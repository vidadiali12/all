import { Link, NavLink } from 'react-router-dom'
import { newsData } from '../../Data/data'
import './FourthElement.css'

const FourthElement = () => {
    return (
        <div className='fourth-element'>
            <div className='head-part'>
                <h1>
                    Last News
                </h1>
                <button>
                    <Link to={'/news'}>
                        All News
                    </Link>
                </button>
            </div>
            <div className='news'>
                {
                    newsData.slice(0, 3).map((e) => {
                        return <div key={e.id} className='news-item'>
                            <div className='item-cover'>
                                <img src={e.img} alt="image" />
                            </div>
                            <span className='item-name'>{e.name}</span>
                            <p className='item-inform'>
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                Incidunt alias voluptatem, quidem a unde laboriosam repudiandae ducimus veniam et!
                                Voluptatum sunt cumque sed molestiae consequatur doloremque corporis magnam unde nulla.50
                            </p>
                            <div className='date-and-button'>
                                <span className='item-date'>{e.date}</span>
                                <NavLink to={`/news/${e.id}`}>read more</NavLink>
                            </div>
                        </div>
                    })
                }
            </div>
        </div>
    )
}

export default FourthElement