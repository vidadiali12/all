import FourthElement from './FourthElement'
import './Home.css'
import SecondElement from './SecondElement'
import ThiredElement from './ThiredElement'
import FirstElement from "./firstElement"

const Home = () => {
    return (
        <div className='home'>
            <FirstElement />
            <SecondElement />
            <ThiredElement />
            <FourthElement />
        </div>
    )
}

export default Home