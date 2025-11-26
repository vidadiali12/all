import { useEffect, useState } from "react"
import AxiosInstance from "./AxiosInstance"
import Box from "@mui/material/Box"
import TextFields from "./Forms/TextFields"
import SelectItem from "./Forms/SelectItem"
import MultipleSelectFrom from "./Forms/MultiSelectForm"
import DescriptionForm from "./Forms/DescriptionForm"
import Button from '@mui/material/Button';
import './Forms/Form.css'

const Create = () => {
    const [country, setCountry] = useState([])
    const [league, setLeague] = useState([])
    const [characteristic, setCharacteristic] = useState([])

    const getData = () => {
        AxiosInstance.get('country/').then((res) => {
            setCountry(res.data)
        })
        AxiosInstance.get('league/').then((res) => {
            setLeague(res.data)
        })
        AxiosInstance.get('characteristic/').then((res) => {
            setCharacteristic(res.data)
        })
    }

    useEffect(() => {
        getData()
    }, [])
    return (
        <div>
            <Box className={"create-form"}>
                <Box className={"form-element"}>
                    <TextFields label={"Club Name"} />
                </Box>
                <Box className={"form-element"}>
                    <TextFields label={"City Name"} />
                </Box>
                <Box>
                    <SelectItem label={"Choose League"} options={league} />
                </Box>
                <Box>
                    <SelectItem label={"Choose Country"} options={country} />
                </Box>
                <Box className={"form-element"}>
                    <TextFields label={"attentance"} />
                </Box>
                <Box>
                    <MultipleSelectFrom label={"Characteristic"} options={characteristic} />
                </Box>
                <Box>
                    <DescriptionForm label={"Description"} row={9} />
                </Box>
            </Box>
            <Box className={"submit-box"}>
                <Button variant="contained">Send Data</Button>
            </Box>
        </div>
    )
}

export default Create