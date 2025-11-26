import React from 'react'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateField } from '@mui/x-date-pickers/DateField';

import '../Login/Login.css'
import { data, NavLink, useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form'
import AxiosInstance from '../Axiosİnstance';



const Register = () => {
  const navigate = useNavigate()
  const { handleSubmit, control } = useForm()

  const submition = (data) => {
    const p1 = document.getElementById('outlined-password-input'), p2 = document.getElementById('outlined-password2-input');
    if (p1.value.trim() === p2.value.trim()) {
      AxiosInstance.post(`register/`, {
        email: data.email,
        password: data.password,
        username: data.username,
        birthDay: data.birthDay ? data.birthDay.format('YYYY-MM-DD') : null  // Dayjs obyektini stringə çeviririk
      })
        .then(
          () => {
            navigate(`/`)
          }
        )
    } else {
      alert("Parolun təkrarı doğru deyil")
    }
  }

  return (
    <div className='form-box'>
      <form onSubmit={handleSubmit(submition)}>
        <Controller
          control={control}
          name='email'
          render={({
            field: { onChange, value },
            fieldState: { error },
            formstate,
          }) => (
            <TextField
              onChange={onChange}
              value={value}
              id="outlined-basic"
              label="Your Email"
              variant="outlined"
              error={!!error} />
          )}
        >
        </Controller>
        <Controller
          control={control}
          name='username'
          render={({
            field: { onChange, value },
            fieldState: { error },
            formstate,
          }) => (
            <TextField
              onChange={onChange}
              value={value}
              id="outlined-username-input"
              label="UserName"
              type="text"
              variant="outlined"
              error={!!error} />
          )}
        >
        </Controller>
        <Controller
          control={control}
          name='birthDay'
          render={({
            field: { onChange, value },
            fieldState: { error },
            formstate,
          }) => (
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={['DateField']}>
                <DateField
                  label="Basic date field"
                  onChange={onChange}
                  value={value}
                  error={!!error} />
              </DemoContainer>
            </LocalizationProvider>
          )}
        >
        </Controller>

        <Controller
          control={control}
          name='password'
          render={({
            field: { onChange, value },
            fieldState: { error },
            formstate,
          }) => (
            <TextField
              onChange={onChange}
              value={value}
              id="outlined-password-input"
              label="Password"
              type="password"
              autoComplete="current-password"
              variant="outlined"
              error={!!error} />
          )}
        >
        </Controller>
        <Controller
          control={control}
          name='password2'
          render={({
            field: { onChange, value },
            fieldState: { error },
            formstate,
          }) => (
            <TextField
              onChange={onChange}
              value={value}
              id="outlined-password2-input"
              label="Confirm Password"
              type="password"
              autoComplete="current-password"
              variant="outlined"
              error={!!error} />
          )}
        >
        </Controller>

        <Stack spacing={2} direction="row" className='login-button'>
          <Button variant="contained" type='submit'>Register</Button>
        </Stack>
        <NavLink to={'/'} style={{ textAlign: 'center' }}>Already registered? Please login</NavLink>
      </form>
    </div>
  )
}

export default Register