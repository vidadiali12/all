import React, { useState } from 'react'
import { FaEdit, FaTrash, FaCheck } from 'react-icons/fa'
import EditUserModal from '../Modals/EditUserModal'
import DeleteUserModal from '../Modals/DeleteUserModal'
import AdminNavigate from './AdminNavigate'

const EditUsers = ({ sub, allUsers, setAllUsers }) => {

  const [currentPage, setCurrentPage] = useState(1)
  const [editingUser, setEditingUser] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const usersPerPage = 10

  const totalPages = Math.ceil(allUsers.length / usersPerPage)
  const startIndex = (currentPage - 1) * usersPerPage
  const currentUsersFiltered = allUsers.filter(user => user.username !== sub)
  const currentUsers = currentUsersFiltered.slice(startIndex, startIndex + usersPerPage)

  return (
    <div className="w-full min-h-screen bg-olive-900 text-white p-6 flex items-center">
      <div className='w-[60%] flex mx-auto bg-olive-700 rounded-lg shadow-lg'>
        <AdminNavigate />
        <div className="w-full bg-olive-700 rounded-lg shadow-lg p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-4 f-full">
            <h2 className="text-2xl font-semibold text-olive-300">İstifadəçilər Paneli</h2>
            <h1 className="text-2xl font-bold text-olive-100 mb-4">
              {allUsers.find((e) => e.username === sub).name} {allUsers.find((e) => e.username === sub).surname}
            </h1>
          </div>

          {/* Description */}
          <p className="text-sm text-olive-200 mb-6">
            Aşağıda sistemdə qeydiyyatda olan istifadəçilərin siyahısı göstərilir. Cəmi <span className="font-semibold">{allUsers.length}</span> nəfər.
          </p>

          {/* Table */}
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-olive-800 text-left">
                <th className="p-2">#</th>
                <th className="p-2">Ad</th>
                <th className="p-2">Soyad</th>
                <th className="p-2">İstifadəçi adı</th>
                <th className="p-2">Ata adı</th>
                <th className="p-2 text-center">Admin</th>
                <th className="p-2 text-center">Əməliyyatlar</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user, index) => (
                <tr key={user.userId} className="border-b border-olive-500 hover:bg-olive-600 transition">
                  <td className="p-2">{startIndex + index + 1}</td>
                  <td className="p-2">{user.name}</td>
                  <td className="p-2">{user.surname}</td>
                  <td className="p-2">{user.username}</td>
                  <td className="p-2">{user.father}</td>
                  <td className="p-2 text-center">
                    {user.admin ? (
                      <span className="text-green-400 text-xl flex justify-center">
                        <FaCheck />
                      </span>
                    ) : (
                      <span className="text-red-400 text-lg">❌</span>
                    )}
                  </td>
                  <td className="p-2 flex justify-center gap-4">
                    <button
                      onClick={() => setEditingUser(user)}
                      className="bg-olive-500 hover:bg-olive-700 text-white p-2 rounded shadow-md transition scale-100 hover:scale-125"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => setConfirmDelete(user)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 text-sm rounded shadow-md transition scale-100 hover:scale-125"
                    >
                      <FaTrash />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-6 text-sm text-olive-200">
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
      {
        editingUser && (
          <EditUserModal editingUser={editingUser} setEditingUser={setEditingUser} ep={`/user/updateUser/${editingUser.userId}`} setAllUsers={setAllUsers} />
        )
      }

      {
        confirmDelete && (
          <DeleteUserModal confirmDelete={confirmDelete} setConfirmDelete={setConfirmDelete} setAllUsers={setAllUsers} />
        )
      }
    </div>
  )
}

export default EditUsers
