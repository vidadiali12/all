import React from 'react'

const RegisterTextArea = () => {
    return (
        <div className='register-second'>
            <label htmlFor="textAreaOther">
                <span>Qeyd</span>
                <textarea name="textAreaOther" id="textAreaOther" className='textAreas' placeholder='Qeyd'></textarea>
                <p>Qeyd boş qala bilməz</p>
            </label>
            <label htmlFor="textAreaReason">
                <span>Əməliyyat Səbəbi</span>
                <textarea name="textAreaReason" id="textAreaReason" className='textAreas' placeholder='Əməliyyat Səbəbi'></textarea>
                <p>Əməliyyat səbəbi qeyd olunmaldıır</p>
            </label>
        </div>
    )
}

export default RegisterTextArea