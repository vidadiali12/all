import { FaUserPlus, FaUsers, FaUserEdit } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import AdminCard from './AdminCard';

const Admin = ({ person }) => {

  const navigate = useNavigate();

  const goPages = (url) => {
    person.admin ? goUsers(url) : null;
  }

  const goUsers = (url) => {
    navigate(url)
    localStorage.setItem("route", url)
  }


  return (
    <div className="min-h-screen bg-olive-700 pr-[20%] pl-[20%] flex flex-col gap-5 items-center justify-center">
      <div className='flex justify-between items-center w-full'>
        <h1 className="text-3xl font-bold text-olive-100 mb-6 w-full">Admin Paneli</h1>
        <button onClick={() => goUsers("/")} className='w-min whitespace-nowrap text-white px-7 py-3 rounded-lg bg-olive-600'>
          Ana Səhifə
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full justify-between">
        {/* İstifadəçi yarat */}
        <AdminCard
          icon={<FaUserPlus size={40} />}
          title="İstifadəçi yarat"
          description="Və ya yeni admin istifadəçi əlavə et"
          onClick={() => goPages("/page")}
        />
        {/* İstifadəçiləri görüntülə */}
        <AdminCard
          icon={<FaUsers size={40} />}
          title="İstifadəçiləri görüntülə"
          description="Bütün istifadəçiləri siyahıla"
          onClick={() => goPages("/all-users")}
        />
        {/* İstifadəçiləri redaktə et */}
        <AdminCard
          icon={<FaUserEdit size={40} />}
          title="İstifadəçiləri redaktə et"
          description="Mövcud istifadəçiləri dəyiş"
          onClick={() => goPages("/edit-users")}
        />
      </div>
    </div>
  )
}

export default Admin
