import { useEffect, useState } from 'react'
import './RegisterCheckBox.css'

const RegisterCheckBox = ({ active, setActive, registered, setRegistered, confidental, setConfidental, typeText }) => {

    const [activeClass, setActiveClass] = useState('')
    const [confidentalClass, setConfidentalClass] = useState('')

    useEffect(() => {
        if (typeText === "Məlumat daşıyıcısı") {
            setActiveClass('special-class')       
            setConfidentalClass('')
        } else {
            setActiveClass('')
            setConfidentalClass('special-class')  
        }
    }, [typeText])

    const handleActiveChange = (e) => {
        setActive(e.target.checked)
    }
    const handleRegisteredChange = (e) => {
        setRegistered(e.target.checked)
    }
    const handleConfidentalChange = (e) => {
        setConfidental(e.target.checked)
    }

    return (
        <div className='check-box'>
            <label className={`switch ${activeClass}`}>
                <input
                    type="checkbox"
                    id="active"
                    checked={active}
                    onChange={handleActiveChange}
                />
                <span className="slider"></span>
                <span className="label-text">Aktiv</span>
            </label>

            <label className={`switch ${confidentalClass}`}>
                <input
                    type="checkbox"
                    id="confidental"
                    checked={confidental}
                    onChange={handleConfidentalChange}
                />
                <span className="slider"></span>
                <span className="label-text">Məxfi</span>
            </label>

            <label className="switch">
                <input
                    type="checkbox"
                    id="registered"
                    checked={registered}
                    onChange={handleRegisteredChange}
                />
                <span className="slider"></span>
                <span className="label-text">Qeydiyyatdan keçmiş</span>
            </label>
        </div>
    )
}

export default RegisterCheckBox
