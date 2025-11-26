import { Navigate, Outlet } from "react-router-dom"

const SaveNavigation = () => {
    const token = localStorage.getItem('myEmail')

    return (
        token ? <Outlet /> : <Navigate to={'/'} />
    )
}

export default SaveNavigation