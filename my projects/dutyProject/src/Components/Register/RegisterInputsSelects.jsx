import React from 'react'

const RegisterInputsSelects = ({ chooseRank, chooseDepartment, choosePrf, chooseType, chooseUnit, accountsDepartments, accountsRank, accountsType, accountsUnits, departmentValue}) => {
    return (
        <div className='register-first'>
            <label htmlFor="rank">
                <select name="rank" id="rank" onChange={chooseRank} className='selects'>
                    <option value="rank">Rütbə</option>
                    {
                        accountsRank.map((e, index) => (
                            <option value={index} key={index}>
                                {e.rankName}
                            </option>
                        ))
                    }
                </select>
                <p>Rütbə seçilməlidir</p>
            </label>
            <label htmlFor="position">
                <input type="text" name='position' id='position' className='inputs' placeholder=' ' />
                <span>Vəzifə</span>
                <p>Vəzifə boş qalmamalıdır</p>
            </label>
            <label htmlFor="name">
                <input type="text" name='name' id='name' className='inputs' placeholder=' ' />
                <span>Ad</span>
                <p>Ad boş qalmamalıdır</p>
            </label>
            <label htmlFor="surname">
                <input type="text" name='surname' id='surname' className='inputs' placeholder=' ' />
                <span>Soyad</span>
                <p>Soyad boş qalmamalıdır</p>
            </label>
            <label htmlFor="father">
                <input type="text" name='father' id='father' className='inputs' placeholder=' ' />
                <span>Ata adı</span>
                <p>Ata adı boş qalmamalıdır</p>
            </label>
            <label htmlFor="type">
                <select name="type" id="type" onChange={chooseType} className='selects'>
                    <option value="type">İstifadəçi növü seç</option>
                    {
                        accountsType.map((e, index) => (
                            <option value={index} key={index}>
                                {e.typeName}
                            </option>
                        ))
                    }
                </select>
                <p>İstifadəçi növü seçilməlidir</p>
            </label>
            <label htmlFor="department">
                <select name="department" id="department" onChange={chooseDepartment} className='selects'>
                    <option value="department">Baş idarə seç</option>
                    {
                        accountsDepartments.map((e, index) => (
                            <option value={e.id} key={index}>
                                {e.departmentName}
                            </option>
                        ))
                    }
                </select>
                <p>Baş idarə seçilməlidir</p>
            </label>
            <label htmlFor="unit">
                <select name="unit" id="unit" onChange={chooseUnit} className='selects'>
                    <option value="unit">Bölmə seç</option>
                    {
                        departmentValue === "department" ?
                            accountsUnits.map((e, index) => (
                                <option value={index} key={index}>
                                    {e.unitName}
                                </option>
                            ))
                            :
                            accountsUnits.filter((e) => e.departmentsId === departmentValue).map((e, index) => (
                                <option value={index} key={index}>
                                    {e.unitName}
                                </option>
                            ))
                    }
                </select>
                <p>Bölmə seçilməlidir</p>
            </label>
            <label htmlFor="userName">
                <input type="text" name='userName' id='userName' className='inputs' placeholder=' ' />
                <span>İstifadəçi adı</span>
                <p>Username boş qalmamalıdır</p>
            </label>
            <label htmlFor="password">
                <input type="password" name='password' id='password' className='inputs' placeholder=' ' />
                <span>Parol</span>
                <p>Parol boş qalmamalıdır</p>
            </label>
            <div className='phone-label'>
                <label htmlFor="prf">
                    <select name="prf" id="prf" onChange={choosePrf} className='selects'>
                        <option value="994">+994</option>
                        <option value="90">+90</option>
                    </select>
                    <p>Seçim edilməlidir</p>
                </label>
                <label htmlFor="phoneNumber">
                    <input type="number" name='phoneNumber' id='phoneNumber' className='inputs' placeholder=' ' />
                    <span>Nömrə</span>
                    <p>Nömrə boş qalmamalıdır</p>
                </label>
            </div>
        </div>
    )
}

export default RegisterInputsSelects