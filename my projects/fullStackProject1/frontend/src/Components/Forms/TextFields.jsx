import TextField from '@mui/material/TextField';
import './Form.css'

const TextFields = ({ label }) => {
    return (
        <TextField className='input-field'
            id="outlined-basic"
            label={label}
            variant="outlined"
        />
    );
}

export default TextFields