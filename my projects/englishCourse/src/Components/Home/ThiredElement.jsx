import { Link } from 'react-router-dom'
import './ThiredElement.css'
import { courseData } from '../../Data/data'
import CourseItem from '../Courses/CourseItem'

const ThiredElement = () => {
    return (
        <div className='thired-element'>
            <div className='head-part'>
                <h1>
                    Popular courses
                </h1>
                <button>
                    <Link to={'/courses'}>
                        All courses
                    </Link>
                </button>
            </div>
            <div className='courses'>
                {
                    courseData.slice(0, 3).map((e) => {
                        return <CourseItem item={e} />
                    })
                }
            </div>
        </div>
    )
}

export default ThiredElement