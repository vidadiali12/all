import { useState, useEffect } from "react";
import api from "../api";
import Loading from "../Loading/Loading";

const EditUserModal = ({ editingUser, setEditingUser, ep, setAllUsers }) => {

    const [inputsValue, setInputsValue] = useState({});
    const [loading, setLoading] = useState(false);

    // Fill form when editingUser changes
    useEffect(() => {
        if (editingUser) {
            setInputsValue({
                username: editingUser.username || "",
                password: editingUser.password || "",
                name: editingUser.name || "",
                surname: editingUser.surname || "",
                father: editingUser.father || ""
            });
        }
    }, [editingUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputsValue((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const editUser = async (e) => {
        e.preventDefault();
        setLoading(true);

        const token = localStorage.getItem("chatUserAccess");
        if (!token) return;

        try {
            await api.put(ep, inputsValue, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });
            setLoading(false);
            setEditingUser(null);
            const updatedUser = {
                ...editingUser,     // userId, isActive, isAdmin və s.
                ...inputsValue      // name, surname, username, password, father
            };

            setAllUsers((prevUsers) =>
                prevUsers.map((user) =>
                    user.userId === updatedUser.userId ? updatedUser : user
                )
            );

        } catch (err) {
            console.error("Redaktə xətası:", err);
            setLoading(false);
        }
    };

    return (
        loading ? (
            <Loading loadingMessage={"Məlumatlar dəyişdirilir..."} />
        ) : (
            <div>
                {editingUser && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                        <div className="bg-olive-700 p-6 rounded-lg shadow-lg w-full max-w-md">
                            <h3 className="text-lg font-semibold text-olive-300 mb-4">
                                Redaktə et: {editingUser.name} {editingUser.surname}
                            </h3>
                            <form className="space-y-3" onSubmit={editUser}>
                                <input
                                    name="name"
                                    type="text"
                                    value={inputsValue.name}
                                    onChange={handleChange}
                                    className="w-full p-2 rounded bg-olive-600 text-white"
                                />
                                <input
                                    name="surname"
                                    type="text"
                                    value={inputsValue.surname}
                                    onChange={handleChange}
                                    className="w-full p-2 rounded bg-olive-600 text-white"
                                />
                                <input
                                    name="username"
                                    type="text"
                                    value={inputsValue.username}
                                    onChange={handleChange}
                                    className="w-full p-2 rounded bg-olive-600 text-white"
                                />
                                <input
                                    name="password"
                                    type="text"
                                    value={inputsValue.password}
                                    onChange={handleChange}
                                    className="w-full p-2 rounded bg-olive-600 text-white"
                                />
                                <input
                                    name="father"
                                    type="text"
                                    value={inputsValue.father}
                                    onChange={handleChange}
                                    className="w-full p-2 rounded bg-olive-600 text-white"
                                />
                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        onClick={() => setEditingUser(null)}
                                        className="px-4 py-2 bg-olive-500 hover:bg-olive-600 rounded text-white"
                                    >
                                        Ləğv et
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-olive-800 hover:bg-olive-900 rounded text-white shadow-md"
                                    >
                                        Yadda saxla
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        )
    );
};

export default EditUserModal;
