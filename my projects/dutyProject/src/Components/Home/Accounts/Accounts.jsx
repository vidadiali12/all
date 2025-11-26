import { useEffect, useState } from 'react';
import './Accounts.css'
import { FaPlus } from 'react-icons/fa';
import { FiEdit } from "react-icons/fi";
import { MdHistory } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";

const Accounts = ({ showRegister, setShowRegister }) => {
    const [tableData, setTableData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const createElement = () => {
        setShowRegister(true)
    }

    useEffect(() => {
        let data = [];
        if (localStorage.getItem("myAccountsData")) {
            data = JSON.parse(localStorage.getItem("myAccountsData"));
        }
        setTableData(data);
    }, [localStorage.getItem("myAccountsData")])

    // Ümumi səhifə sayı
    const totalPages = Math.ceil(tableData.length / itemsPerPage);

    // Bu səhifəyə aid elementlər (reverse sonra slice)
    const paginatedData = tableData
        .slice()
        .reverse()
        .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // Səhifə nömrələrini yaradıb map etmək üçün array
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    return (
        <div className='accounts'>
            <div className='filtr'></div>
            <div className='create'>
                <button className='create-button' onClick={createElement}>
                    <FaPlus style={{ fontSize: 15, color: 'white' }} />
                    <span>Hesab Yarat</span>
                </button>
            </div>
            <div className='table-box'>
                <table>
                    <thead>
                        <tr>
                            <th>Rütbə</th>
                            <th>Ad Soyad Ata adı</th>
                            <th>Vəzifə</th>
                            <th>İstifadəçi adı</th>
                            <th>Növ</th>
                            <th>Bölmə</th>
                            <th>Status</th>
                            <th>Son dəyişiklik tarixi</th>
                            <th>Əməliyyatlar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.map((e) => (
                            <tr key={e.id}>
                                <td>{e.rank}</td>
                                <td>{`${e.name} ${e.surname} ${e.father}`}</td>
                                <td>{e.position}</td>
                                <td>{e.userName}</td>
                                <td>{e.type}</td>
                                <td>{e.unit}</td>
                                <td className='status-col'>
                                    <button style={e.type === "Məlumat daşıyıcısı" ? e.confidental === true ? { backgroundColor: 'red' } : { backgroundColor: '#0070D2' } :
                                        e.active === true ? { backgroundColor: 'var(--mainColor)' } : { backgroundColor: '#dc3545' }}>
                                        {
                                            e.type === "Məlumat daşıyıcısı" ? e.confidental === true ? "Məxfi" : "Qeyri Məxfi" : e.active === true ? "Aktiv" : "Deaktiv"
                                        }
                                    </button>
                                </td>
                                <td>{e.update}</td>
                                <td>
                                    <div className="actions">
                                        <FiEdit />
                                        <MdHistory />
                                        <RiDeleteBin6Line />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Pagination */}
            <div className="pagination">
                <button>{`${itemsPerPage} / ${tableData.length}`}</button>
                <div>
                    {pages.map(page => (
                        <button
                            key={page}
                            className={page === currentPage ? 'active' : ''}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Accounts;
