import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9095",
});

let isRefreshing = false;
let refreshPromise = null;

api.interceptors.request.use(async (config) => {
  let token = localStorage.getItem("chatUserAccess");
  const expiration = localStorage.getItem("tokenExpiration");
  const firstLogin = localStorage.getItem("firstLogin"); // İlk login flag

  if (token && expiration) {
    const now = new Date();
    const [datePart, timePart] = expiration.split(" ");
    const [ey, em, ed] = datePart.split("-").map(Number);
    const [eh, emin] = timePart.split(":").map(Number);

    const expDate = new Date(ey, em - 1, ed, eh, emin);
    let diffMinutes = (expDate - now) / 1000 / 60;

    // --- İlk login token üçün diff məhdudiyyəti ---
    if (firstLogin) {
      console.log(emin, "hh", now.getMinutes())
      if (emin < now.getMinutes() && eh === now.getHours()) {
        diffMinutes = emin - now.getMinutes() + 15;
        console.log("🕒 İlk login üçün diffMinutes:", diffMinutes.toFixed(1));
      }
      else if (eh !== now.getHours()) {
        diffMinutes = 15 - (60 - emin + now.getMinutes());
        console.log("🕒 İlk login üçün diffMinutes and hours:", diffMinutes.toFixed(1));
      }
      diffMinutes = Math.max(0, diffMinutes);

      console.log(token)

    } else {
      console.log("🕒 refresh token üçün diffMinutes:", diffMinutes.toFixed(1));
      console.log(token)
    }


    // Token expire olmağa 1 dəqiqə qalmış refresh et
    if (diffMinutes <= 1) {
      if (!isRefreshing) {
        localStorage.removeItem("firstLogin");
        isRefreshing = true;

        refreshPromise = axios
          .create() // Refresh üçün yeni instance, recursion olmaması üçün
          .put("http://localhost:9095/auth/renewToken", { refreshToken: token })
          .then((res) => {
            const { token: newToken, expirationDate } = res.data.data;
            localStorage.setItem("chatUserAccess", newToken);
            localStorage.setItem("tokenExpiration", expirationDate);
            token = newToken;
            console.log("🔁 Token yeniləndi:", expirationDate);
            return newToken;
          })
          .catch((err) => {
            console.error("❌ Token refresh error:", err);
            localStorage.removeItem("chatUserAccess");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("tokenExpiration");
          })
          .finally(() => {
            isRefreshing = false;
            refreshPromise = null;
          });
      }

      // Əgər refresh gedirsə, request gözləsin
      await refreshPromise;
    }

    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
}, (error) => Promise.reject(error));

export { refreshPromise }; // Home.jsx-də gözləmək üçün export edə bilərik
export default api;

