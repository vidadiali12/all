import './Register.css'
import { accountsDepartments, accountsRank, accountsType, accountsUnits } from '../Data/Data';
import { useState } from 'react';
import RegisterTextArea from './RegisterTextArea';
import RegisterInputsSelects from './RegisterInputsSelects';
import RegisterCheckBox from './RegisterCheckBox';
import RegisterDevice from './RegisterDevice';

const Register = ({ showRegister, setShowRegister }) => {
    const [typeValue, setTypeValue] = useState('type');
    const [typeText, setTypeText] = useState('');
    const [departmentValue, setDepartmentValue] = useState('department');
    const [departmentText, setDepartmentText] = useState('');
    const [unitValue, setUnitValue] = useState('unit');
    const [unitText, setUnitText] = useState('');
    const [rankValue, setRankValue] = useState('rank');
    const [rankText, setRankText] = useState('');
    const [prfValue, setPrfValue] = useState('994');
    const [prfText, setPrfText] = useState('');


    const [memoryUnitValue, setMemoryUnitValue] = useState('memory');
    const [memoryUnitText, setMemoryUnitText] = useState('');


    const [active, setActive] = useState(false)
    const [registered, setRegistered] = useState(false)
    const [confidental, setConfidental] = useState(false)

    const chooseType = (event) => {
        const element = event.target;
        const thisOption = element.options[element.selectedIndex];
        setTypeValue(thisOption.value.trim())
        setTypeText(thisOption.textContent.trim())
    }

    const chooseDepartment = (event) => {
        const element = event.target;
        const thisOption = element.options[element.selectedIndex];
        setDepartmentValue(thisOption.value.trim())
        setDepartmentText(thisOption.textContent.trim())
    }

    const chooseUnit = (event) => {
        const element = event.target;
        const thisOption = element.options[element.selectedIndex];
        setUnitValue(thisOption.value.trim())
        setUnitText(thisOption.textContent.trim())
    }

    const chooseRank = (event) => {
        const element = event.target;
        const thisOption = element.options[element.selectedIndex];
        setRankValue(thisOption.value.trim())
        setRankText(thisOption.textContent.trim())
    }

    const choosePrf = (event) => {
        const element = event.target;
        const thisOption = element.options[element.selectedIndex];
        setPrfValue(thisOption.value.trim())
        setPrfText(thisOption.textContent.trim())
    }

    const inputs = document.getElementsByClassName('inputs');
    const selects = document.getElementsByClassName('selects');
    const textAreas = document.getElementsByClassName('textAreas');

    const register = (f) => {

        f.preventDefault();

        const accountsRequired = Array.from(accountsType).filter((e) => e.typeName === typeText);

        let data = JSON.parse(localStorage.getItem('myAccountsData'));
        if (!data) data = []

        let countOfError = 0;

        const findInput = (id) => {
            const indexOfInput = Array.from(inputs).findIndex(input => input.id === id);
            return indexOfInput;
        }

        const findSelect = (id) => {
            const selectOfInput = Array.from(selects).findIndex(select => select.id === id);
            return selectOfInput;
        }
        const findTextAreas = (id) => {
            const areasOfInput = Array.from(textAreas).findIndex(area => area.id === id);
            return areasOfInput;
        }
        for (let i = 0; i < inputs.length; i++) {
            inputs[i].nextElementSibling.nextElementSibling.style.display = "none";
            inputs[i].classList.remove('inputs-error');
        }
        for (let i = 0; i < selects.length; i++) {
            selects[i].nextElementSibling.style.display = "none";
            selects[i].classList.remove('inputs-error');
        }
        for (let i = 0; i < textAreas.length; i++) {
            textAreas[i].nextElementSibling.style.display = "none";
            textAreas[i].classList.remove('inputs-error');
        }

        if (textAreas[1].value.trim() === "") {
            textAreas[1].nextElementSibling.style.display = "flex";
            textAreas[1].classList.add('inputs-error');
            countOfError++;
        }
        for (let i = 0; i < inputs.length; i++) {
            if (inputs[i].value.trim() === "" && accountsRequired[0][inputs[i].getAttribute("id")]) {
                inputs[i].nextElementSibling.nextElementSibling.style.display = "flex";
                inputs[i].classList.add('inputs-error');
                countOfError++;
            }
        }

        const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

        if (inputs[findInput('password')].value.length < 8 && accountsRequired[0].password) {
            inputs[findInput('password')].nextElementSibling.nextElementSibling.style.display = "flex";
            inputs[findInput('password')].classList.add('inputs-error');
            inputs[findInput('password')].nextElementSibling.nextElementSibling.textContent = "Parol ən az 8 elementdən ibarət olmalıdır"
            countOfError++;
        }
        else if (!pattern.test(inputs[findInput('password')].value) && accountsRequired[0].password) {
            inputs[findInput('password')].nextElementSibling.nextElementSibling.style.display = "flex";
            inputs[findInput('password')].classList.add('inputs-error');
            inputs[findInput('password')].nextElementSibling.nextElementSibling.textContent = "Parol [A, a, 1, simvol] struktruna uymalıdır"
            countOfError++;
        }
        if (Array.from(data).filter(element => element.userName === inputs[findInput('userName')].value && element.type === typeText).length !== 0 && accountsRequired[0].userName) {
            inputs[findInput('userName')].nextElementSibling.nextElementSibling.style.display = "flex";
            inputs[findInput('userName')].classList.add('inputs-error');
            inputs[findInput('userName')].nextElementSibling.nextElementSibling.textContent = "Bu istifadəçi adı və növü ilə mövcuddur"
            countOfError++;
        }

        const rawPhone = inputs[findInput('phoneNumber')].value;
        const cleanedPhone = rawPhone[0] === '0' ? rawPhone.slice(1) : rawPhone;

        if (prfValue === '994') {
            if ((cleanedPhone.length <= 8 || cleanedPhone.length >= 10) && accountsRequired[0].number) {
                inputs[findInput('phoneNumber')].nextElementSibling.nextElementSibling.style.display = 'flex'
                inputs[findInput('phoneNumber')].nextElementSibling.nextElementSibling.textContent = 'Uzunluq və ya format uyğun deyil'
                inputs[findInput('phoneNumber')].classList.add('inputs-error');
                countOfError++;
            }
        }
        else if (prfValue === '90') {
            if ((cleanedPhone.length <= 9 || cleanedPhone.length >= 11) && accountsRequired[0].number) {
                inputs[findInput('phoneNumber')].nextElementSibling.nextElementSibling.style.display = 'flex'
                inputs[findInput('phoneNumber')].nextElementSibling.nextElementSibling.textContent = 'Uzunluq və ya format uyğun deyil'
                inputs[findInput('phoneNumber')].classList.add('inputs-error');
                countOfError++;
            }
        }

        if (typeValue === 'type') {
            selects[findSelect('type')].nextElementSibling.style.display = "flex"
            selects[findSelect('type')].classList.add('inputs-error');
            countOfError++;
        }
        if (departmentValue === 'department') {
            selects[findSelect('department')].nextElementSibling.style.display = "flex"
            selects[findSelect('department')].classList.add('inputs-error');
            countOfError++;
        }
        if (unitValue === 'unit') {
            selects[findSelect('unit')].nextElementSibling.style.display = "flex"
            selects[findSelect('unit')].classList.add('inputs-error');
            countOfError++;
        }
        if (rankValue === 'rank') {
            selects[findSelect('rank')].nextElementSibling.style.display = "flex"
            selects[findSelect('rank')].classList.add('inputs-error');
            countOfError++;
        }


        if (countOfError != 0) {
            return;
        }
        else {
            const now = new Date();

            const year = now.getFullYear();         // İl (məs: 2025)
            const month = now.getMonth() + 1;       // Ay (0-11 olduğu üçün +1 etməliyik)
            const day = now.getDate();              // Gün (1-31)
            const hour = now.getHours();            // Saat (0-23)
            const minute = now.getMinutes();        // Dəqiqə (0-59)
            const second = now.getSeconds();

            console.log(document.getElementById("memory") + memoryUnitText, document.getElementById("serialNumber"), document.getElementById("brand"))
            const element = {
                id: data.length + 1,
                name: document.getElementById('name').value,
                surname: document.getElementById('surname').value,
                father: document.getElementById('father').value,
                position: document.getElementById('position').value,
                type: typeText,
                department: departmentText,
                unit: unitText,
                rank: rankText,
                phoneNumber: `${prfText}${cleanedPhone}`,
                userName: document.getElementById('userName').value,
                password: document.getElementById('password').value,
                createdDate: `${year}-${month}-${day} ${hour}:${minute}:${second}`,
                update: `${year}-${month}-${day} ${hour}:${minute}:${second}`,
                active: typeText === "Məlumat daşıyıcısı" ? null : active,
                registered: registered,
                confidental: typeText === "Məlumat daşıyıcısı" ? confidental : null,
                serialNumber: typeText === "Məlumat daşıyıcısı" ? document.getElementById("serialNumber").value : null,
                memory: typeText === "Məlumat daşıyıcısı" ? `${document.getElementById("memory").value}${memoryUnitText}` : null,
                brand: typeText === "Məlumat daşıyıcısı" ? document.getElementById("brand").value : null
            }

            data.push(element)
            localStorage.setItem('myAccountsData', JSON.stringify(data));
            closeRegister()
        }
    }


    const closeRegister = () => {
        for (let i = 0; i < inputs.length; i++) {
            inputs[i].nextElementSibling.nextElementSibling.style.display = "none";
            inputs[i].classList.remove('inputs-error');
        }
        for (let i = 0; i < selects.length; i++) {
            selects[i].nextElementSibling.style.display = "none";
            selects[i].classList.remove('inputs-error');
        }
        setShowRegister(false)
    }
    return (
        <div className='register-form'>
            <form action="" onSubmit={register}>
                <div className='register-inform'>
                    <span>
                        Hesab Yarat
                    </span>
                </div>
                <RegisterInputsSelects
                    chooseRank={chooseRank} chooseDepartment={chooseDepartment} choosePrf={choosePrf} chooseType={chooseType} chooseUnit={chooseUnit}
                    accountsDepartments={accountsDepartments} accountsRank={accountsRank} accountsType={accountsType} accountsUnits={accountsUnits}
                    departmentValue={departmentValue} />
                {
                    typeText === "Məlumat daşıyıcısı" ? <RegisterDevice memoryUnitText={memoryUnitText} setMemoryUnitText={setMemoryUnitText}
                        memoryUnitValue={memoryUnitValue} setMemoryUnitValue={setMemoryUnitValue} /> : null
                }
                <RegisterTextArea />
                <RegisterCheckBox active={active} setActive={setActive} registered={registered} setRegistered={setRegistered} confidental={confidental} setConfidental={setConfidental} typeText={typeText} />
                <div className='button-box'>
                    <button onClick={closeRegister}>Bağla</button>
                    <button type='submit'>Qeyd et</button>
                </div>
            </form>

        </div>
    )
}

export default Register