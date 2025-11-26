import React, { useEffect, useState } from 'react'
import AxiosInstance from '../Axiosİnstance'
import { Box } from '@mui/system'

const Home = () => {

  const [myData, setMyData] = useState([])

  const getData = () => {
    AxiosInstance.get(`users/`).then((res) => setMyData(res.data)).catch((error) => alert(error))
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div>
      <div>
        {
          myData.map((e) => {
            return <Box key={e.id} sx={{ p: 2, m: 2, boxShadow: 3 }}>
              <div>
                ID: {e.id}
              </div>
              <div>
                Email: {e.email}
              </div>
            </Box>
          })
        }
      </div>
    </div>
  )
}

export default Home