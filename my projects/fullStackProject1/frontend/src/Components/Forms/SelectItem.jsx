import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useState } from 'react';

const SelectItem = ({ label, options }) => {
    const [changesElement, setChangesElement] = useState('');
    const handleChange = (event) => {
        setChangesElement(event.target.value);
    };

    return (
        <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">{label}</InputLabel>
            <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={changesElement}
                label={label}
                onChange={handleChange}
            >
                {
                    options.map((option) => {
                        return <MenuItem value={option.id} key={option.id}>{option.name}</MenuItem>
                    })
                }
            </Select>
        </FormControl>
    );
}


export default SelectItem