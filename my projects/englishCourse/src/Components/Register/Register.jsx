import './Register.css'
import logo from '../../Images/Logo/logo-1.jpg'

const Register = () => {
    const register = (f) => {

        f.preventDefault();

        let data = JSON.parse(localStorage.getItem('myData'));
        if (!data) data = []

        let countOfError = 0;

        const inputs = document.getElementsByClassName('inputs');

        const findInput = (id) => {
            const indexOfInput = Array.from(inputs).findIndex(input => input.id === id);
            return indexOfInput;
        }

        for (let i = 0; i < inputs.length; i++) {
            inputs[i].nextElementSibling.nextElementSibling.style.display = "none";
            inputs[i].classList.remove('inputs-error');
        }
        for (let i = 0; i < inputs.length; i++) {
            if (inputs[i].value.trim() === "") {
                inputs[i].nextElementSibling.nextElementSibling.style.display = "flex";
                inputs[i].classList.add('inputs-error');
                countOfError++;
            }
        }

        const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

        if (inputs[findInput('passwordRepeat')].value.length < 8) {
            inputs[findInput('passwordRepeat')].nextElementSibling.nextElementSibling.style.display = "flex";
            inputs[findInput('passwordRepeat')].classList.add('inputs-error');
            inputs[findInput('passwordRepeat')].nextElementSibling.nextElementSibling.textContent = "Parol ən az 8 elementdən ibarət olmalıdır"
            return;
        }
        else if (!pattern.test(inputs[findInput('passwordRepeat')].value)) {
            inputs[findInput('passwordRepeat')].nextElementSibling.nextElementSibling.style.display = "flex";
            inputs[findInput('passwordRepeat')].classList.add('inputs-error');
            inputs[findInput('passwordRepeat')].nextElementSibling.nextElementSibling.textContent = "Parol [A, a, 1, simvol] struktruna uymalıdır"
            return;
        }
        else {
            if (inputs[findInput('passwordRepeat')].value !== inputs[findInput('password')].value) {
                inputs[findInput('passwordRepeat')].nextElementSibling.nextElementSibling.style.display = "flex";
                inputs[findInput('passwordRepeat')].classList.add('inputs-error');
                inputs[findInput('passwordRepeat')].nextElementSibling.nextElementSibling.textContent = "Təkrar parol uyğunlaşmadı"
                return;
            }
        }
        if (Array.from(data).filter(element => element.userName === inputs[findInput('username')].value).length !== 0) {
            inputs[findInput('username')].nextElementSibling.nextElementSibling.style.display = "flex";
            inputs[findInput('username')].classList.add('inputs-error');
            inputs[findInput('username')].nextElementSibling.nextElementSibling.textContent = "Bu istifadəçi mövcuddur"
            return;
        }

        if (countOfError != 0) {
            return;
        }
        else {
            const element = {
                id: data.length + 1,
                name: document.getElementById('name').value,
                surname: document.getElementById('surname').value,
                mail: document.getElementById('mail').value,
                userName: document.getElementById('username').value,
                name: document.getElementById('name').value,
                password: document.getElementById('password').value
            }
            data.push(element)
            localStorage.setItem('myData', JSON.stringify(data));
            document.location = "/"
        }
    }
    return (
        <div className='register-form'>
            <form action="">
                <div className='register-inform'>
                    <img src={logo} alt="logo" />
                    <span>
                        Register
                    </span>
                </div>
                <div>
                    <label htmlFor="name">
                        <input type="text" name='name' id='name' className='inputs' required placeholder=' ' />
                        <span>Name</span>
                        <p>Ad boş qalmamalıdır</p>
                    </label>
                    <label htmlFor="surname">
                        <input type="text" name='surname' id='surname' className='inputs' required placeholder=' ' />
                        <span>Surname</span>
                        <p>Soyad boş qalmamalıdır</p>
                    </label>
                    <label htmlFor="mail">
                        <input type="email" name='mail' id='mail' className='inputs' required placeholder=' ' />
                        <span>Gmail</span>
                        <p>Gmail boş qalmamalıdır</p>
                    </label>
                    <label htmlFor="username">
                        <input type="text" name='username' id='username' className='inputs' required placeholder=' ' />
                        <span>Username</span>
                        <p>Username boş qalmamalıdır</p>
                    </label>
                    <label htmlFor="password">
                        <input type="password" name='password' id='password' className='inputs' required placeholder=' ' />
                        <span>Password</span>
                        <p>Parol boş qalmamalıdır</p>
                    </label>
                    <label htmlFor="passwordRepeat">
                        <input type="password" name='passwordRepeat' id='passwordRepeat' className='inputs' required placeholder=' ' />
                        <span>Repeat Password</span>
                        <p>Təkrar parol boş qalmamalıdır</p>
                    </label>
                </div>

                <button onClick={register}>Sign Up</button>
            </form>

        </div>
    )
}

export default Register