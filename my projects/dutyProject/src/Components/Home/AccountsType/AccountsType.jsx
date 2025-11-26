import { accountsType } from '../../Data/Data';
import './AccountsType.css'
import { FaPlus } from 'react-icons/fa';
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { typeArray } from './TypeArray';
import { useState } from 'react';
import AccountTypeModal from './AccountTypeModal';

const AccountsType = () => {
    const [openModal, setOpenModal] = useState(null);


    const createElement = () => {
        setOpenModal(true)
    }
    return (
        <div className='accounts-type'>
            <div className='create'>
                <span>
                    İstifadəçi növləri
                </span>
                <button className='create-button' onClick={createElement}>
                    <FaPlus style={{ fontSize: 15, color: 'white' }} />
                    <span>İstifadəçi növü Yarat</span>
                </button>
            </div>
            <div className='table'>
                <div className='head'>
                    <div className='head-row'>
                        <span>
                            Növlər
                        </span>
                        <span>
                            Tələb olunan sahələr
                        </span>
                        <span>
                            Əməliyyatlar
                        </span>
                    </div>
                </div>
                <div className='body'>
                    {
                        accountsType.map((e) => {
                            return <div key={e.id} >
                                <span>
                                    {e.typeName}
                                </span>
                                <div>
                                    {Object.entries(e).map(([key, value]) => {
                                        if (typeof value === 'boolean' && value === true && key !== 'typeName') {
                                            return typeArray.map((f) => {
                                                if (f.objectName === key) {
                                                    return <span key={key}>{f.name}</span>
                                                }
                                            })
                                        }
                                    })}
                                </div>
                                <div className='oporate'>
                                    <button>
                                        <FiEdit />
                                    </button>
                                    <button>
                                        <RiDeleteBin6Line />
                                    </button>
                                </div>
                            </div>
                        })
                    }
                </div>
            </div>
            {
                openModal ? <AccountTypeModal /> : null
            }
        </div>
    )
}

export default AccountsType