import './Modal.css'

const Modal = ({ message, setMessage, answer, setAnswer, exitAccount, setExitAccount, isQuestion, setIsQuestion }) => {

    const accept = () => {
        setAnswer(true)
    }
    const reject = () => {
        setAnswer(false)
        setExitAccount(false);
    }
    return (
        <div className='modal-back'>
            <div className='modal'>
                <p>
                    {
                        message
                    }
                </p>
                <div>
                    <button onClick={reject} style={isQuestion ? { backgroundColor: 'red' } : { backgroundColor: 'gray' }}>
                        {
                            !isQuestion ? 'Bağla' : 'Xeyr'
                        }
                    </button>
                    <button onClick={accept} style={isQuestion ? { display: 'inline-block' } : { display: 'none' }}>
                        Bəli
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Modal