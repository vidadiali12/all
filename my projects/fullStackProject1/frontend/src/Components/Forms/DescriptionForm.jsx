import TextField from '@mui/material/TextField';

const DescriptionForm = ({label, row}) => {
    return (
        <TextField style={{width: '100%'}}
            id="outlined-multiline-static"
            label={label}
            multiline
            rows={row}
            defaultValue={label}
        />
    );
}

export default DescriptionForm