import api, { refreshPromise } from "../api";
import { arrayBufferToBase64 } from "../Functions/Functions";
import { MdSend, MdClose } from "react-icons/md";

const Edited = ({ setShowEditArea, endPoint, setNewMessage, newMessage }) => {

    const edit = async () => {
        if (refreshPromise) await refreshPromise;
        const token = localStorage.getItem("chatUserAccess");
        const publicKeyBase64 = localStorage.getItem("serverPublicKey");

        if (!token || !newMessage || !publicKeyBase64) {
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

        try {
            const res = await api.put(
                endPoint, payload, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
            );
            setNewMessage("")
            setShowEditArea(false)
        } catch (err) {
            console.error("❌ Delete error:", err);
        }
    }

    const closeEdit = () => {
        setNewMessage("")
        setShowEditArea(false)
    }
    return (
        <div className="p-3 bg-olive-700 flex items-center gap-2 relative">
            
            {/* Üst qatda görünən redaktə preview */}
            <div className="absolute top-[-35px] left-0 w-full bg-black/40 text-white px-8 py-2 flex items-center justify-between rounded-sm z-10 border-t-[3px] border-white">
                <span className="text-sm truncate max-w-[90%]">{newMessage}</span>
                <button
                    onClick={closeEdit}
                    className="ml-2 text-white hover:text-red-300 transition"
                >
                    <MdClose size={18} />
                </button>
            </div>

            {/* Mesaj input və göndərmə */}
            <input
                type="text"
                placeholder="Redaktə et"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 rounded-md px-3 py-2 focus:outline-none"
                onKeyDown={(e) => {
                    if (e.key === "Enter") edit();
                }}
            />
            <button
                onClick={edit}
                className="p-2 bg-olive-500 hover:bg-olive-600 rounded-md text-white"
            >
                <MdSend size={20} />
            </button>
        </div>

    )
}

export default Edited