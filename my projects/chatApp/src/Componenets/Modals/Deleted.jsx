import { useState } from "react";
import api, { refreshPromise } from "../api";
import { decryptMessage } from "../Functions/Functions";

const Deleted = ({ className = "", style = {}, messageId, setShowEditArea, setMessageId, setNewMessage, currentChat }) => {

    const deleteMessage = async (endPoint) => {
        const token = localStorage.getItem("chatUserAccess")
        if (!token) return;

        try {
            const res = await api.delete(
                endPoint, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
            );

        } catch (err) {
            console.error("❌ Delete error:", err);
        }
    }



    const takeMessageById = () => {
        setNewMessage("")

        const fetchMessage = async () => {
            try {
                if (refreshPromise) await refreshPromise;
                const token = localStorage.getItem("chatUserAccess");
                const res = await api.get(`/chat/getChatMessages/${currentChat.groupId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const messages = res.data.data || [];
                const decryptedMessages = await Promise.all(
                    messages.map(async (msg) => {
                        try {
                            const decryptedText = await decryptMessage(msg);
                            let parsedMessage = null;

                            try {
                                parsedMessage = JSON.parse(decryptedText);
                                if (parsedMessage.id === messageId) {
                                    setNewMessage(parsedMessage.message)
                                }
                            } catch {
                                parsedMessage = { message: decryptedText };
                            }
                            return { ...msg, decryptedText, parsedMessage };
                        } catch (err) {
                            console.warn("❌ Decryption failed for message:", msg.messageId, err);
                            return { ...msg, decryptedText: "[Decryption error]", parsedMessage: null };
                        }
                    })
                );
            } catch (err) {
                console.error("❌ Failed to fetch messages:", err);
            }
        };

        fetchMessage();
    }

    const editMessage = () => {
        setMessageId(messageId)
        setShowEditArea(true)
        takeMessageById()
    }

    return (
        <div
            className={`rounded-lg py-1 px-3 border border-gray-200 shadow-xl bg-white w-[min-content] whitespace-nowrap
                  animate-slideDown ${className} text-[14px] pb-[6px]`}
            style={style}
        >
            <div className="flex flex-col items-end">
                <button
                    onClick={() => deleteMessage(`/chat/deleteForMe/${messageId}`)}
                    className="px-2 py-[1px] w-min whitespace-nowrap text-red-500 
                    hover:bg-red-100 transition text-right">
                    Ancaq özündən Sil
                </button>
                <button
                    onClick={() => deleteMessage(`/chat/deleteForAll/${messageId}`)}
                    className="px-2 py-[1px] w-min whitespace-nowrap text-red-500 
                    hover:bg-red-100 transition text-right"
                >
                    Hər kəsdən sil
                </button>

                <button
                    onClick={editMessage}
                    className="px-2 py-[1px] w-min whitespace-nowrap text-green-500 
                    hover:bg-green-100 transition text-right"
                >
                    Redaktə et
                </button>

                <button className="px-2 py-[1px] text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition w-[min-content] whitespace-nowrap mt-[4px]">
                    Ləğv et
                </button>
            </div>
        </div>
    );
};

export default Deleted;
