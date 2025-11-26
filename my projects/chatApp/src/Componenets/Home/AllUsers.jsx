import { useState, useRef, useEffect } from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'
import AdminNavigate from './AdminNavigate'

const USERS_PER_PAGE = 2

const AllUsers = ({ sub, allUsers }) => {
    const [expandedUser, setExpandedUser] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState("")
    const expandedRef = useRef(null)


    const toggleExpand = (key) => {
        setExpandedUser(prev => (prev === key ? null : key))
    }

    useEffect(() => {
        if (expandedRef.current) {
            expandedRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }, [expandedUser])

    const filteredUsersFirst = allUsers.filter(user => user.surname !== sub)
    const filteredUsers = filteredUsersFirst.filter(user =>
        `${user.name} ${user.surname} ${user.username}`.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE)
    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * USERS_PER_PAGE,
        currentPage * USERS_PER_PAGE
    )

    return (
        <div className="min-h-screen bg-olive-700 p-8 flex flex-col items-center relative">
            <h1 className="text-3xl font-bold text-olive-100 mb-4">İstifadəçi Paneli</h1>
            <p className="text-olive-300 mb-6 text-center max-w-xl text-lg">
                Buradan bütün istifadəçiləri görüntüləyə, onların məlumatlarını yoxlaya və admin statusunu görə bilərsiniz.
            </p>
            <div className="text-olive-200 mb-6 text-sm flex gap-6">
                <p>Ümumi istifadəçi sayı: <span className="font-bold">{allUsers.length}</span></p>
                <p>Admin sayı: <span className="font-bold">{allUsers.filter(u => u.admin).length}</span></p>
            </div>

            <div className='w-[80%] flex gap-10'>
                <AdminNavigate />
                <div className='flex flex-col w-full'>
                    <div className="flex justify-between items-center mt-5 mb-8 w-full gap-10">
                        <input
                            type="text"
                            placeholder="İstifadəçi axtar..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value)
                                setCurrentPage(1)
                            }}
                            className="px-4 py-2 rounded w-full bg-olive-100 text-olive-800 placeholder-olive-500 shadow"
                        />
                    </div>
                    <div className="w-[full] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-4">
                        {paginatedUsers.map((user, index) => {
                            const uniqueKey = `${user.username}-${index}`
                            const initials = `${user.name?.[0] ?? ''}${user.surname?.[0] ?? ''}`.toUpperCase()
                            const isExpanded = expandedUser === uniqueKey

                            return (
                                <div
                                    key={uniqueKey}
                                    ref={isExpanded ? expandedRef : null}
                                    className={`bg-olive-100 hover:bg-olive-200 transition-all duration-300 rounded-xl p-6 shadow-lg h-[min-content] ${user.admin ? 'border-l-4 border-green-500' : ''
                                        }`}
                                >
                                    <div
                                        className="flex items-center justify-between cursor-pointer"
                                        onClick={() => toggleExpand(uniqueKey)}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="bg-olive-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl shadow">
                                                {initials}
                                            </div>
                                            <div>
                                                <span className="text-xl font-semibold text-olive-800 hover:underline">
                                                    {user.name} {user.surname}
                                                </span>
                                                {user.admin && (
                                                    <span className="block text-xs bg-green-200 text-green-800 px-2 py-1 rounded mt-1 w-fit">
                                                        Admin
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-olive-700">
                                            {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                                        </div>
                                    </div>

                                    <div
                                        className={`transition-all duration-500 overflow-hidden ${isExpanded ? 'max-h-40 mt-4' : 'max-h-0'
                                            } text-sm text-olive-700 space-y-1`}
                                    >
                                        <p><span className="font-medium">İstifadəçi adı:</span> {user.username}</p>
                                        <p><span className="font-medium">Ata adı:</span> {user.father}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-between items-center mt-6 text-sm text-olive-200 w-full">
                        <span>Səhifə {currentPage} / {totalPages}</span>
                        <div className="flex gap-2">
                            {Array.from({ length: totalPages }, (_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`px-3 py-1 rounded ${currentPage === i + 1
                                        ? 'bg-olive-600 text-white'
                                        : 'bg-gray-700 text-olive-200 hover:bg-gray-600'
                                        } transition`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AllUsers
