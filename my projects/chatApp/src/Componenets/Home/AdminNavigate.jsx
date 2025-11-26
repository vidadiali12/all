import { useNavigate, useLocation } from 'react-router-dom'
import { FaHome, FaUsers, FaUserPlus, FaUserEdit } from 'react-icons/fa'
const AdminNavigate = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const GoPackage = (url) => {
        navigate(url)
        localStorage.setItem("route", url)
    }

    const links = [
        { label: "Ana səhifə", path: "/", icon: <FaHome /> },
        { label: "Redaktə et", path: "/edit-users", icon: <FaUserEdit /> },
        { label: "Bütün istifadəçilər", path: "/all-users", icon: <FaUsers /> },
        { label: "İstifadəçi yarat", path: "/page", icon: <FaUserPlus /> },
    ]

    return (
        <div className="h-[auto] w-16 flex items-center z-50">
            <div className='h-[min-content] w-full bg-olive-800 flex flex-col shadow-lg '>
                {links
                    .filter(link => link.path !== location.pathname)
                    .map(link => (
                        <div
                            key={link.path}
                            onClick={() => GoPackage(link.path)}
                            className="group relative w-full h-[55px] flex flex-col items-center justify-center cursor-pointer hover:bg-olive-600 transition"
                        >
                            <div className="text-white text-xl">{link.icon}</div>
                            <span className="absolute left-12 top-1/2 -translate-y-1/2 bg-olive-800 text-white text-sm px-4 rounded 
                            shadow-md hidden group-hover:block whitespace-nowrap h-full leading-[55px]">
                                {link.label}
                            </span>
                        </div>
                    ))}
            </div>
        </div>
    )
}

export default AdminNavigate
