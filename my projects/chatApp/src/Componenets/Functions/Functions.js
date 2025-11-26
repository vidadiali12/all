
export function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let b of bytes) {
        binary += String.fromCharCode(b);
    }
    return btoa(binary);
}

export async function decryptMessage(msg) {
    const privateKeyJwk = JSON.parse(localStorage.getItem("chatPrivateKey"));
    const privateKey = await window.crypto.subtle.importKey(
        "jwk",
        privateKeyJwk,
        { name: "RSA-OAEP", hash: "SHA-256" },
        false,
        ["decrypt"]
    );

    // 🔓 AES açarını RSA ilə decrypt et
    const encryptedKeyBytes = Uint8Array.from(atob(msg.encryptedKey), c => c.charCodeAt(0));
    const rawAesKey = await window.crypto.subtle.decrypt(
        { name: "RSA-OAEP" },
        privateKey,
        encryptedKeyBytes
    );

    const aesKey = await window.crypto.subtle.importKey(
        "raw",
        rawAesKey,
        { name: "AES-CBC" },
        false,
        ["decrypt"]
    );

    // 🔓 IV və mesajı decrypt et
    const iv = Uint8Array.from(atob(msg.iv), c => c.charCodeAt(0));
    const cipherTextBytes = Uint8Array.from(atob(msg.cipherText), c => c.charCodeAt(0));

    const decryptedBuffer = await window.crypto.subtle.decrypt(
        { name: "AES-CBC", iv },
        aesKey,
        cipherTextBytes
    );

    return new TextDecoder().decode(decryptedBuffer);
}