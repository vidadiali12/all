
import { AiOutlineInfoCircle } from "react-icons/ai";
import Deleted from '../Modals/Deleted'

const Message = ({ i, msg, activeDeletedId, userId, user, showInform, modalPos, setShowEditArea, setMessageId, setNewMessage, currentChat }) => {
    return (
        <div
            key={i}
            className={`${userId === msg.parsedMessage?.senderId ? 'self-end' : 'self-start'
                }`}
        >
            <div className={`flex flex-col gap-[2px] ${user.userId === msg.parsedMessage?.senderId ? 'items-end' : 'items-start'}`}>
                <div className="flex gap-1 items-center">
                    {
                        msg.parsedMessage?.senderId === userId && !msg.parsedMessage?.deleted ? <div
                            className="flex items-center justify-center w-[17px] h-[17px] rounded-full bg-white shadow cursor-pointer"
                            onClick={(e) => showInform(e.currentTarget, msg.parsedMessage?.id)}
                        >
                            <AiOutlineInfoCircle className="text-gray-500" size={16} />
                            {activeDeletedId === msg.parsedMessage?.id && (
                                <Deleted
                                    className="fixed bg-white shadow-lg border"
                                    style={{ top: modalPos.top, left: modalPos.left }}
                                    messageId={msg.parsedMessage?.id}
                                    setShowEditArea={setShowEditArea}
                                    setMessageId={setMessageId}
                                    setNewMessage={setNewMessage}
                                    currentChat={currentChat}
                                />
                            )}
                        </div> : null
                    }

                    {
                        msg.parsedMessage?.deleted ?
                            msg.parsedMessage?.senderId === userId ?
                                null :
                                <span className="italic bg-olive-100 text-olive-300 px-2 py-[3px] rounded-[3px]">Mesaj silinib</span>
                            :
                            <span className={`bg-olive-200 text-olive-900 px-2 py-[3px] rounded-[3px] w-[min-content] whitespace-nowrap 
                            ${msg.parsedMessage?.isEdited && ("italic text-olive-500")}`}>
                                {msg.parsedMessage?.message || msg.decryptedText || msg.cipherText}
                            </span>
                    }
                </div>

                {
                    msg.parsedMessage?.deleted &&
                        msg.parsedMessage?.senderId === userId ? null :
                        <div className={`text-olive-100 text-[9px] flex gap-1  
                        ${user.userId === msg.parsedMessage?.senderId ? 'pr-1' : 'pl-1'}`}>
                            <span>
                                {
                                    msg.parsedMessage?.time.split(" ").slice(3, 4).join(" ").slice(0, 5)
                                }
                            </span>
                            {
                                msg.parsedMessage?.isEdited && !msg.parsedMessage?.deleted ? <span className="italic">redaktə olunub</span> : null
                            }
                        </div>
                }
            </div>
        </div>
    )
}

export default Message