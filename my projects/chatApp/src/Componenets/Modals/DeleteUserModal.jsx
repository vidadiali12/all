import React, { useState } from 'react'
import Loading from '../Loading/Loading'
import api from '../api'

const DeleteUserModal = ({ confirmDelete, setConfirmDelete, setAllUsers }) => {
    const [loading, setLoading] = useState(false)

    const deleteUser = async () => {
        setLoading(true)
        const token = localStorage.getItem("chatUserAccess")
        if (!confirmDelete || !token || token === "undefined") return;

        try {
            const resData = await api.delete(`/user/deleteUser/${confirmDelete.userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setConfirmDelete(null)
            setLoading(false)
            setAllUsers((prevUsers) =>
                prevUsers.filter((user) => user.userId !== confirmDelete.userId)
            );
        } catch (error) {
            console.log(error)
        }
    }

    return (
        loading ? <Loading loadingMessage={"İstifadəçi silinir..."} /> :
            <div>
                {/* Delete Confirmation */}
                {confirmDelete && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                        <div className="bg-olive-700 p-6 rounded-lg shadow-lg w-full max-w-sm text-center">
                            <p className="text-olive-200 mb-4">
                                <span className="font-semibold">{confirmDelete.name}</span> adlı istifadəçini silmək istədiyinizə əminsiniz?
                            </p>
                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={() => setConfirmDelete(null)}
                                    className="px-4 py-2 bg-olive-500 hover:bg-olive-600 rounded text-white"
                                >
                                    Ləğv et
                                </button>
                                <button
                                    onClick={() => {
                                        deleteUser()
                                    }}
                                    className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white shadow-md"
                                >
                                    Sil
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
    )
}

export default DeleteUserModal