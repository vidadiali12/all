import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Componenets/Home/Home";
import Login from "./Componenets/Login/Login";
import { useEffect, useState } from "react";
import Page from "./Componenets/Home/Page";
import { jwtDecode } from "jwt-decode";
import Admin from "./Componenets/Home/Admin";
import api, { refreshPromise } from "./Componenets/api";
import EditUsers from "./Componenets/Home/EditUsers";
import AllUsers from "./Componenets/Home/AllUsers";

function App() {
  const [access, setAccess] = useState(false);
  const [sub, setSub] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [person, setPerson] = useState(null)
  const [allUsers, setAllUsers] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("chatUserAccess");
    if (storedToken) {
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const sub = decoded?.sub || null;
        if (sub) {
          setSub(sub);
          setAccess(true);
        } else {
          setSub(null);
          setAccess(false);
        }
      } catch {
        setSub(null);
        setAccess(false);
      }
    } else {
      setSub(null);
      setAccess(false);
    }
  }, [token]);

  const location = useLocation();

  useEffect(() => {
    if (access) {
      localStorage.setItem("route", location.pathname);

      const callData = async () => {
        try {
          if (refreshPromise) await refreshPromise;

          const usersRes = (await api.get("/user/getAllUsers")).data.data;
          usersRes.forEach((e) => {
            if (e.username === sub) {
              setPerson(e)
            }
          })
          setAllUsers(usersRes)
        } catch (err) {
          console.error("Error fetching data:", err);
        }
      };

      callData()
    }
  }, [location.pathname, access]);

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      {access ? (
        <>
          <Route
            path="/"
            element={
              <Home
                sub={sub}
                setSub={setSub}
                setAccess={setAccess}
                token={token}
                setToken={setToken}
              />
            }
          />
          {person ? (
            <>
              {person.admin && <Route path="/page" element={<Page person={person} />} />}
              {person.admin && <Route path="/admin" element={<Admin person={person} />} />}
              {person.admin && <Route path="/all-users" element={<AllUsers sub={sub} allUsers={allUsers} />} />}
              {person.admin && <Route path="/edit-users" element={<EditUsers sub={sub} allUsers={allUsers} setAllUsers={setAllUsers} />} />}
            </>
          ) : null}

          <Route path="*" element={<Navigate to={`${localStorage.getItem("route")}`} replace />} />
        </>
      ) : (
        <>
          <Route
            path="/login"
            element={
              <Login
                setAccess={setAccess}
                setSub={setSub}
                setToken={setToken}
              />
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      )}
    </Routes>
  );
}

export default App;
