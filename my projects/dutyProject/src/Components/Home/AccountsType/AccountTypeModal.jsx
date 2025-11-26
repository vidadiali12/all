import './AccountsType.css'
import { typeArray } from './TypeArray'

const AccountTypeModal = () => {
    return (
        <div className='account-type-modal'>
            <form>
                <span>Hesab Növləri</span>
                <label>
                    <input type="text" placeholder='Növ adı yaz' />
                </label>
                <div className='types'>
                    {
                        typeArray.map((e) => {
                            return <div key={e.id}>
                                <label htmlFor={e.objectName}>
                                    <input type="checkbox" name={e.objectName} id={e.objectName} />
                                    <span>{e.name}</span>
                                </label>
                            </div>
                        })
                    }
                </div>
                <div className='buttons'>
                    <button>Bağla</button>
                    <button>Yarat</button>
                </div>
            </form>
        </div>
    )
}

export default AccountTypeModal