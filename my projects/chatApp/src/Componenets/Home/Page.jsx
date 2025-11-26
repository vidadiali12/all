import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import Loading from "../Loading/Loading";

const Page = ({ person }) => {
  const [loading, setLoading] = useState(false);

  const initialForm = {
    username: "",
    password: "",
    confirmPassword: "",
    name: "",
    surname: "",
    father: "",
    admin: false,
  };

  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("chatUserAccess");

    if (formData.password !== formData.confirmPassword) {
      alert("⚠️ Şifrələr üst-üstə düşmür!");
      return;
    }

    const newUser = {
      username: formData.username,
      password: formData.password,
      name: formData.name,
      surname: formData.surname,
      father: formData.father
    };

    if (formData.admin) {
      // 🔐 Admin yaratmaq üçün query parametrləri və sadə header
      const url = `auth/createAdmin?admin_username=adminadmin&admin_password=admin1234!`;
      const headers = {
        "Content-Type": "application/json"
      };

      try {
        setLoading(true)
        const res = await api.post(url, newUser, { headers });
        console.log("Admin created:", res.data);
        alert("✅ Admin uğurla yaradıldı!");
        setFormData(initialForm);
        setLoading(false)
      } catch (err) {
        console.error("Admin yaratma xətası:", err.response?.data || err.message);
        alert("❌ Admin yaratmaq mümkün olmadı!");
      }

    } else {
      // 👤 Normal user yaratmaq üçün JWT token və body
      const url = "user/createUser";
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      };

      try {
        setLoading(true)
        const res = await api.post(url, newUser, { headers });
        console.log("User created:", res.data);
        alert("✅ İstifadəçi uğurla əlavə olundu!");
        setFormData(initialForm);
        setLoading(false)
      } catch (err) {
        console.error("User yaratma xətası:", err.response?.data || err.message);
        alert("❌ İstifadəçi yaratmaq mümkün olmadı!");
      }
    }
  };


  const goBack = () => {

    const goPages = () => {
      navigate("/admin")
      localStorage.setItem("route", "/admin")
    }

    person.admin ? goPages() : null;
    
  }

  return (
    <>
      {loading ? (
        <Loading loadingMessage={"Hesab yaradılır..."} />
      ) :
        (<div className="min-h-screen flex items-center justify-center bg-olive-100">
          <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
            <h1 className="text-2xl font-bold text-center text-olive-700 mb-6">
              Qeydiyyat
            </h1>
            <form className="grid grid-cols-2 gap-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Ad"
                value={formData.name}
                onChange={handleChange}
                className="border border-customGray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-olive-400"
                required
              />
              <input
                type="text"
                name="surname"
                placeholder="Soyad"
                value={formData.surname}
                onChange={handleChange}
                className="border border-customGray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-olive-400"
                required
              />
              <input
                type="text"
                name="father"
                placeholder="Ata adı"
                value={formData.father}
                onChange={handleChange}
                className="border border-customGray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-olive-400"
                required
              />
              <input
                type="text"
                name="username"
                placeholder="İstifadəçi adı"
                value={formData.username}
                onChange={handleChange}
                className="border border-customGray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-olive-400"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Şifrə"
                value={formData.password}
                onChange={handleChange}
                className="border border-customGray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-olive-400"
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Şifrə təkrarı"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="border border-customGray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-olive-400"
                required
              />

              <div className="flex items-center gap-4 col-span-2">
                <label className="flex items-center gap-1 text-customGray-100">
                  <input
                    type="checkbox"
                    name="admin"
                    checked={formData.admin}
                    onChange={handleChange}
                  />
                  <span>Admin</span>
                </label>
              </div>

              <button
                type="submit"
                className="col-span-2 bg-olive-500 text-white font-semibold py-2 rounded-lg hover:bg-olive-600 transition"
              >
                Qeydiyyatdan keç
              </button>
            </form>

            <button
              onClick={goBack}
              className="mt-4 w-full bg-customGray-100 text-white font-semibold py-2 rounded-lg hover:bg-customGray-50 transition"
            >
              Admin Panel
            </button>
          </div>
        </div>
        )}
    </>
  );

};

export default Page;
