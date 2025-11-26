import { useState } from 'react';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const Login = ({ setAccess, setSub, setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();


  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let b of bytes) {
      binary += String.fromCharCode(b);
    }
    return btoa(binary);
  }


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const keyPair = await window.crypto.subtle.generateKey(
        {
          name: "RSA-OAEP",
          modulusLength: 2048,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: "SHA-256",
        },
        true,
        ["encrypt", "decrypt"]
      );

      const privateKeyJwk = await window.crypto.subtle.exportKey("jwk", keyPair.privateKey);
      localStorage.setItem("chatPrivateKey", JSON.stringify(privateKeyJwk));

      const exportedPublicKey = await window.crypto.subtle.exportKey("spki", keyPair.publicKey);
      const base64 = arrayBufferToBase64(exportedPublicKey);

      const res = await axios.put("http://localhost:9095/auth/signIn", {
        username,
        password,
        publicKey: base64
      });

      localStorage.setItem("serverPublicKey", res.data.publicKey);

      console.log("✅ signIn response:", res.data);

      const token = res.data.token || res.data?.data?.token;
      const expirationDate = res.data.expirationDate || res.data?.data?.expirationDate;
      const serverPublicKey = res.data.publicKey || res.data?.data?.publicKey;

      if (!token) throw new Error("Backend cavabında token yoxdur!");

      localStorage.setItem("chatUserAccess", token);
      localStorage.setItem("tokenExpiration", expirationDate);
      localStorage.setItem("firstLogin", expirationDate);
      if (serverPublicKey) {
        localStorage.setItem("serverPublicKey", serverPublicKey); // ✅ sadəcə base64 saxlanılır
      }

      setToken(token);
      setSub(jwtDecode(token)?.sub || null);
      setAccess(true);
      navigate("/");
      localStorage.setItem("route", "/")
    } catch (err) {
      console.error("❌ Login error:", err);
      setError("Giriş uğursuz oldu. Yenidən yoxlayın.");
    }
  };


  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-olive-700">Daxil ol</h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 text-olive-700 font-semibold">İstifadəçi adı</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-olive-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-olive-700 font-semibold">Şifrə</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full border border-gray-300 rounded px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-olive-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-olive-600"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            className="bg-olive-500 hover:bg-olive-600 text-white font-semibold py-2 rounded transition"
          >
            Giriş et
          </button>
        </form>
      </div>
    </section>
  );
};

export default Login;
