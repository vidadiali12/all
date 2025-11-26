import { useEffect, useRef, useState } from "react";
import { MdSend, MdAdminPanelSettings } from "react-icons/md";
import { FiLogOut } from "react-icons/fi";
import { FaUserEdit } from 'react-icons/fa'
import { useNavigate } from "react-router-dom";
import Loading from "../Loading/Loading";
import Users from "./Users";
import api, { refreshPromise } from "../api";
import Message from "./Message";
import { arrayBufferToBase64, decryptMessage } from "../Functions/Functions";
import Edited from "../Modals/Edited";
import EditUserModal from "../Modals/EditUserModal";
// import { Client } from "@stomp/stompjs";


const Home = ({ sub, setSub, setAccess, token, setToken }) => {
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);
    const containerRef = useRef(null);
    const prevMessagesRef = useRef([]);

    const [user, setUser] = useState({});
    const [userId, setUserId] = useState(null);
    const [totalUsers, setTotalUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentChat, setCurrentChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [stompClient, setStompClient] = useState(null);
    const [dateOfMessages, setDateOfMessages] = useState(null)
    const [groupId, setGroupId] = useState(null);
    const [isUserAtBottom, setIsUserAtBottom] = useState(true);
    const [activeDeletedId, setActiveDeletedId] = useState(null);
    const [modalPos, setModalPos] = useState({ top: 0, left: 0 });
    const [showEditArea, setShowEditArea] = useState(false);
    const [messageId, setMessageId] = useState(null)
    const [editingUser, setEditingUser] = useState(null)


    useEffect(() => {
        const callData = async () => {
            try {
                if (refreshPromise) await refreshPromise;

                const usersRes = await api.get("/user/getAllUsers");
                setTotalUsers(usersRes.data.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };
        callData();
    }, []);

    useEffect(() => {
        if (loading) return;
        const u = totalUsers.find((e) => e.username === sub);
        setUser(u);
        setUserId(u?.userId);
    }, [loading, sub, totalUsers]);



    // useEffect(() => {
    //     if (!currentChat) return; 

    //     const TOKEN = localStorage.getItem("chatUserAccess")
    //     if (!TOKEN) return

    //     const setupWebSocket = async () => {
    //         if (refreshPromise) await refreshPromise;

    //         const client = new Client({
    //             brokerURL: "ws://localhost:9095/ws",
    //             connectHeaders: { Authorization: `Bearer ${TOKEN}` },
    //             debug: console.log,
    //             reconnectDelay: 5000,
    //             onConnect: () => {
    //                 console.log("✅ STOMP connected");

    //                 client.subscribe(`/topic/room.${currentChat.groupId}`, (message) => {
    //                     const body = JSON.parse(message.body);
    //                     const decryptedText = body.cipherText ? atob(body.cipherText) : "";
    //                     setMessages((prev) => [...prev, { ...body, decryptedText }]);
    //                     console.log("📩 New message:", body);
    //                 });
    //             },
    //             onStompError: (frame) => console.error("❌ STOMP error:", frame.headers?.message),
    //             onWebSocketError: (error) => console.error("❌ WebSocket error:", error),
    //         });

    //         client.activate();
    //         setStompClient(client);

    //         return () => {
    //             client.deactivate();
    //             setStompClient(null);
    //             console.log("WebSocket disconnected");
    //         };
    //     };

    //     setupWebSocket();
    // }, [currentChat]);


    useEffect(() => {
        if (!currentChat) return;
        setGroupId(currentChat.groupId);
        setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }, [currentChat])

    const logOut = async () => {
        try {
            const res = await api.put("http://localhost:9095/auth/signOut")
            console.log("sign out", res.data)
            localStorage.removeItem("chatUserAccess");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("tokenExpiration");
            localStorage.removeItem("firstLogin");
            localStorage.removeItem("chatUserAccess");
            setToken(null);
            setSub(null);
            setAccess(false);
        }
        catch (err) {
            console.log("sign out error", err)
        }
    };

    useEffect(() => {
        const prevMessages = prevMessagesRef.current;
        const newMessages = messages;

        const isNewMessageAdded =
            newMessages.length > prevMessages.length &&
            newMessages[newMessages.length - 1]?.messageId !==
            prevMessages[prevMessages.length - 1]?.messageId;

        if (isUserAtBottom && isNewMessageAdded) {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }

        prevMessagesRef.current = newMessages;
    }, [messages, isUserAtBottom]);


    useEffect(() => {
        if (!currentChat || !userId) return;

        const fetchMessages = async () => {
            try {
                if (refreshPromise) await refreshPromise;
                const token = localStorage.getItem("chatUserAccess");
                const res = await api.get(`/chat/getChatMessages/${currentChat.groupId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                let dateOfMessage = [], fullDateOfMessages = [];
                const messages = res.data.data || [];
                const decryptedMessages = await Promise.all(
                    messages.map(async (msg) => {
                        try {
                            const decryptedText = await decryptMessage(msg);
                            let parsedMessage = null;

                            try {
                                parsedMessage = JSON.parse(decryptedText);
                            } catch {
                                parsedMessage = { message: decryptedText };
                            }

                            if (!dateOfMessage.includes(parsedMessage.time.split(" ").slice(0, 3).join(" "))) {
                                fullDateOfMessages.push(parsedMessage.time)
                                dateOfMessage.push(parsedMessage.time.split(" ").slice(0, 3).join(" "));
                            }
                            return { ...msg, decryptedText, parsedMessage };
                        } catch (err) {
                            console.warn("❌ Decryption failed for message:", msg.messageId, err);
                            return { ...msg, decryptedText: "[Decryption error]", parsedMessage: null };
                        }
                    })
                );

                setMessages(decryptedMessages);
                setDateOfMessages([...fullDateOfMessages])
            } catch (err) {
                console.error("❌ Failed to fetch messages:", err);
            }
        };

        // 🔹 İlk dəfə dərhal çağır
        fetchMessages();

        // 🔹 Sonra hər 1 saniyədən bir çağır
        const interval = setInterval(fetchMessages, 1000);

        return () => clearInterval(interval);
    }, [currentChat, userId]);


    const sendMessage = async () => {
        try {
            if (refreshPromise) await refreshPromise;
            const token = localStorage.getItem("chatUserAccess");
            const publicKeyBase64 = localStorage.getItem("serverPublicKey");

            if (!token || !currentChat || !groupId || !newMessage || !publicKeyBase64) {
                console.warn("Missing required data");
                return;
            }

            const binary = atob(publicKeyBase64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }
            const keyBuffer = bytes.buffer;

            const publicKey = await window.crypto.subtle.importKey(
                "spki",
                keyBuffer,
                { name: "RSA-OAEP", hash: "SHA-256" },
                false,
                ["encrypt"]
            );

            const aesKey = await window.crypto.subtle.generateKey(
                { name: "AES-CBC", length: 256 },
                true,
                ["encrypt", "decrypt"]
            );

            const iv = window.crypto.getRandomValues(new Uint8Array(16));

            const encodedMessage = new TextEncoder().encode(newMessage);
            const cipherBuffer = await window.crypto.subtle.encrypt(
                { name: "AES-CBC", iv },
                aesKey,
                encodedMessage
            );

            const rawAesKey = await window.crypto.subtle.exportKey("raw", aesKey);
            const encryptedAesKeyBuffer = await window.crypto.subtle.encrypt(
                { name: "RSA-OAEP" },
                publicKey,
                rawAesKey
            );

            const cipherText = arrayBufferToBase64(cipherBuffer);
            const encryptedKey = arrayBufferToBase64(encryptedAesKeyBuffer);
            const ivBase64 = arrayBufferToBase64(iv.buffer);

            const payload = {
                cipherText,
                encryptedKey,
                iv: ivBase64
            };

            const response = await api.post(`/chat/sendMessage/${currentChat.groupId}`, payload, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });

            console.log("✅ Message sent:", response.data);
            setNewMessage("");
            setTimeout(() => {
                messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
            }, 100);

        } catch (err) {
            console.error("❌ Message send failed:", err.response?.data || err.message);
        }
    };


    const showInform = (element, id) => {
        const rect = element.getBoundingClientRect();

        if (activeDeletedId === id) {
            setActiveDeletedId(null);
        } else {
            setActiveDeletedId(id);
            setModalPos({
                top: rect.top - 10,
                left: rect.left - 161
            });
        }
    };


    const goAdmin = () => {
        navigate("/admin")
        localStorage.setItem("route", "/admin")
    }


    return (
        <>
            {loading ? (
                <Loading loadingMessage={"Məlumatlar yüklənir..."} />
            ) : (
                <section className="min-h-screen bg-olive-900 flex flex-col items-center justify-center">
                    {/* --- Başlıq --- */}
                    <div className="bg-olive-700 flex items-center gap-3 shadow-lg p-3 lg:w-[60%] w-[90%]">
                        <div className="w-[45px] h-[45px] bg-olive-200 rounded-3xl text-xl flex justify-center items-center">
                            {totalUsers.find((e) => e.username === sub)?.name[0]}
                        </div>
                        <h1 className="text-olive-100">
                            {totalUsers.find((e) => e.username === sub)?.name}{" "}
                            {totalUsers.find((e) => e.username === sub)?.surname}
                        </h1>
                        <div className="ml-auto flex items-center gap-2">
                            {totalUsers.find((u) => u.userId === userId)?.admin && (
                                <button
                                    onClick={goAdmin}
                                    className="px-3 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-md whitespace-nowrap flex items-center gap-2 transition duration-200 shadow-sm hover:shadow-md"
                                >
                                    <MdAdminPanelSettings size={18} /> Admin
                                </button>
                            )}
                            <button
                                onClick={() => setEditingUser(user)}
                                className="px-3 py-2 bg-green-100 hover:bg-green-200 text-green-600 rounded-md flex items-center gap-2 whitespace-nowrap transition duration-200 shadow-sm hover:shadow-md"
                            >
                                <FaUserEdit size={18} /> Profil
                            </button>
                            <button
                                onClick={logOut}
                                className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-md flex items-center gap-2 whitespace-nowrap transition duration-200 shadow-sm hover:shadow-md"
                            >
                                <FiLogOut size={18} /> Çıxış
                            </button>
                        </div>
                    </div>

                    {/* --- Mesajlaşma --- */}
                    <div className="bg-olive-500 flex h-[80vh] rounded-lg overflow-hidden lg:w-[60%] w-[90%]">
                        <div className="w-[30%] bg-olive-600 p-3 overflow-y-auto">
                            <Users
                                totalUsers={totalUsers}
                                sub={sub}
                                onChatSelect={(chat, msgs) => {
                                    setCurrentChat(chat);
                                    setMessages(msgs);
                                }}
                            />
                        </div>

                        <div className="w-[70%] flex flex-col bg-olive-500">
                            <div className="p-3 bg-olive-800 text-olive-100 font-semibold shadow">
                                {currentChat ? currentChat?.users[1]?.name + " "
                                    + currentChat?.users[1]?.surname : "Chat seç"}
                            </div>

                            {/* Mesajlar sahəsi — flex-1 əlavə olundu */}
                            <div className="flex flex-col gap-2 overflow-y-auto p-3 flex-1 mt-1" ref={containerRef}>
                                {Array.isArray(messages) && messages.length > 0 ? (
                                    messages.map((msg, i) => {
                                        return <>
                                            {
                                                (dateOfMessages?.includes(msg.parsedMessage?.time)) ?
                                                    <div
                                                        key={i + "x"}
                                                        className={`w-[100%] flex justify-center`}
                                                    >
                                                        <span className="bg-white text-olive-900 py-1 px-3 rounded-[3px] w-[min-content] whitespace-nowrap text-[13px]">
                                                            {msg.parsedMessage?.time.split(" ").slice(0, 3).join(" ")}
                                                        </span>
                                                    </div>
                                                    : null
                                            }
                                            <Message i={i} msg={msg} activeDeletedId={activeDeletedId} userId={userId} user={user}
                                                showInform={showInform} modalPos={modalPos} setShowEditArea={setShowEditArea} setMessageId={setMessageId}
                                                setNewMessage={setNewMessage} currentChat={currentChat} />
                                        </>
                                    })
                                ) : (
                                    <p className="text-olive-300">Mesaj yoxdur</p>
                                )}
                                <div ref={messagesEndRef}></div>
                            </div>

                            {/* Input sahəsi — aşağıda sabit qalacaq */}
                            {currentChat && !showEditArea && (
                                <div className="p-3 bg-olive-700 flex items-center gap-2">
                                    <input
                                        type="text"
                                        placeholder="Mesaj yaz..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        className="flex-1 rounded-md px-3 py-2 focus:outline-none"
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") sendMessage();
                                        }}
                                    />
                                    <button
                                        onClick={sendMessage}
                                        className="p-2 bg-olive-500 hover:bg-olive-600 rounded-md text-white"
                                    >
                                        <MdSend size={20} />
                                    </button>
                                </div>
                            )}
                            {
                                currentChat && showEditArea && messageId && (
                                    <Edited setShowEditArea={setShowEditArea} endPoint={`/chat/editMessage/${messageId}`}
                                        setNewMessage={setNewMessage} newMessage={newMessage} />
                                )
                            }
                        </div>

                    </div>
                    {
                        editingUser && totalUsers && (
                            <EditUserModal editingUser={editingUser} setEditingUser={setEditingUser} ep={`/auth/updateMe`} setAllUsers={totalUsers} />
                        )
                    }
                </section>
            )}
        </>
    );
};

export default Home;
