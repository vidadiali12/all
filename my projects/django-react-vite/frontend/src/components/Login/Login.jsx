import React from 'react'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import './Login.css'
import { NavLink, useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import AxiosInstance from '../Axiosİnstance';

const Login = () => {
  const navigate = useNavigate()
  const { handleSubmit, control } = useForm()

  const submition = (data) => {
    AxiosInstance.post(`login/`, {
      email: data.email,
      password: data.password
    })
      .then(
        (response) => {
          localStorage.setItem('myEmail', response.data.user.email)
          navigate(`/home`)
        }
      )
      .catch(
        (error)=>{
          alert(error)
        }
      )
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
        <Stack spacing={2} direction="row" className='login-button'>
          <Button variant="contained" type='submit'>Login</Button>
        </Stack>
        <NavLink to={'/register'} style={{ textAlign: 'center' }}>No account yet? Please register</NavLink>
      </form>
    </div>
  )
}

export default Login