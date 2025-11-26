import { useState } from 'react';
import './RegisterDevice.css'

const RegisterDevice = ({memoryUnitText, setMemoryUnitText, memoryUnitValue, setMemoryUnitValue}) => {

    const [inputValue, setInputValue] = useState('')

    const chooseMemoryUnit = (event) => {
        const element = event.target;
        const thisOption = element.options[element.selectedIndex];
        setMemoryUnitText(thisOption.textContent.trim());
        setMemoryUnitValue(thisOption.value.trim());
    }

    const createValue = (event) => {
        const thisValue = event.target.value;
        // yalnız rəqəmləri saxlayırıq, digərlərini atırıq
        const filteredValue = thisValue.replace(/[^0-9]/g, '');
        setInputValue(filteredValue);
    }

    return (
        <>
            <span className='device-head'>Məlumat Daşıyıcısı</span>
            <div className='register-first register-device'>
                <label htmlFor="serialNumber">
                    <input type="text" name='serialNumber' id='serialNumber' className='inputs' placeholder=' ' />
                    <span>Serial Nömrə</span>
                    <p>Serial Nömrə boş qalmamalıdır</p>
                </label>
                <label htmlFor="brand">
                    <input
                        type="text"
                        name='brand'
                        id='brand'
                        className='inputs'
                        placeholder=' '
                    />
                    <span>Cihazın Markası</span>
                    <p>Yalnız rəqəm daxil edilə bilər</p>
                </label>
                <div className='phone-label'>
                    <label htmlFor="memoryUnit">
                        <select name="memoryUnit" id="memoryUnit" onChange={chooseMemoryUnit} className='selects'>
                            <option value="KB">KB</option>
                            <option value="MB">MB</option>
                            <option value="GB">GB</option>
                        </select>
                        <p>Vahid seçilməlidir</p>
                    </label>
                    <label htmlFor="memory">
                        <input type="text" name='memory' id='memory' className='inputs' placeholder=' '
                            value={inputValue}
                            onChange={createValue} />
                        <span>Tutum</span>
                        <p>Tutum boş qalmamalıdır</p>
                    </label>
                </div>
            </div>
        </>
    )
}

export default RegisterDevice
