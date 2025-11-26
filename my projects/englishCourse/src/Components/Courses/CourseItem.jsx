import { Link } from "react-router-dom"

const CourseItem = ({ item }) => {
    return (
        <div key={item.id} className='courses-item'>
            <span className='item-level-name'>{item.levelName}</span>
            <span className='item-name'>{item.name}</span>
            <span className='item-amount'>{item.amount} ₼</span>
            <p className='item-inform'>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Incidunt alias voluptatem, quidem a unde laboriosam repudiandae ducimus veniam et!
                Voluptatum sunt cumque sed molestiae consequatur doloremque corporis magnam unde nulla.50
            </p>
            <div className='item-box'>
                <div>
                    <span>
                        month
                    </span>
                    <span>
                        {item.month[0]}
                    </span>
                </div>
                <div>
                    <span>
                        days in week
                    </span>
                    <span>
                        {item.dayInWeek[0]}
                    </span>
                </div>
            </div>
            <div className='item-join'>
                <Link to={`/courses/${item.id}`}>
                    Join
                </Link>
            </div>
        </div>
    )
}

export default CourseItem