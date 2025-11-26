import api from "../api";

const Users = ({ totalUsers, sub, onChatSelect }) => {
    
    const takeUser = async (id) => {
        console.log("Clicked userId:", id, "Current user:", sub);

        try {
            const token = localStorage.getItem("chatUserAccess");
            if (!token) {
                console.error("Token tapılmadı!");
                return;
            }

            const res = await api.get("/chat/getMyChats", {
                headers: { Authorization: `Bearer ${token}` },
            });

            const chats = Array.isArray(res.data) ? res.data : res.data.data || [];
            console.log("Chats from server:", chats);

            let chat = chats.find((c) =>
                Array.isArray(c.users) && c.users.some((u) => String(u.userId) === String(id))
            );
            console.log("Selected chat:", chat);

            if (!chat) {
                const createRes = await api.post(
                    "/chat/createChat",
                    {
                        groupName: "Private Chat",
                        userIds: [id],
                    },
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                chat = createRes.data || createRes.data?.data;
                if (!chat || !chat.groupId) {
                    console.error("Chat yaradıla bilmədi!");
                    return;
                }
                console.log("Yeni chat yaradıldı:", chat);
            }

            if (chat.groupId) {
                const msgsRes = await api.get(`/chat/getChatMessages/${chat.groupId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const messages = msgsRes.data?.data || msgsRes.data || [];
                console.log("Messages fetched:", messages);

                onChatSelect(chat, messages);
            } else {
                console.warn("Chat groupId undefined, mesajları çəkmək mümkün deyil!");
            }

        } catch (err) {
            console.error("Chat açılarkən xəta:", err);
        }
    };


    return (
        <div className="flex flex-col gap-2">
            {totalUsers.map((user) => {
                if (user.username !== sub) {
                    return (
                        <div
                            key={user.userId}
                            className="flex items-center gap-3 p-2 bg-olive-700 rounded-md cursor-pointer hover:bg-olive-800 transition"
                            onClick={() => takeUser(user.userId)}
                        >
                            <div className="w-10 h-10 flex items-center justify-center bg-olive-200 text-olive-900 font-bold rounded-full">
                                {user.name[0]}
                            </div>
                            <div className="text-olive-100">
                                <span className="block font-semibold">
                                    {user.name} {user.surname}
                                </span>
                                <span className="text-sm text-olive-300">@{user.username}</span>
                            </div>
                        </div>
                    );
                }
                return null;
            })}
        </div>
    );
};

export default Users;
