import { Link } from 'react-router-dom'
import { courseData } from '../../Data/data'
import './SecondElement.css'

const SecondElement = () => {
    return (
        <div className='second-element'>
            <div className='inform'>
                <h1>Choose your plan</h1>
                <p>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Non, quae! Odio, repellat fugit tenetur dolore nam incidunt quod similique
                    sint mollitia totam eligendi deleniti quisquam reiciendis ut neque ea hic!
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Non, quae! Odio, repellat fugit tenetur dolore nam incidunt quod similique
                    sint mollitia totam eligendi deleniti quisquam reiciendis ut neque ea hic!
                </p>
                <button>
                    <Link to={'/courses'}>
                        View all plans
                    </Link>
                </button>
            </div>
            <div className='courses'>
                {
                    courseData.map((e)=>{
                        return <div key={e.id}>
                            <Link to={`/courses/${e.id}`}>
                                {
                                    e.levelName
                                }
                            </Link>
                        </div>
                    })
                }
            </div>
        </div>
    )
}

export default SecondElement