export const mainUsers = [
    {
        id: 1,
        name: 'Vidadi',
        surname: 'Əlizadə',
        rank: 'əsgər',
        position: 'Developer',
        userName: 'vidadi.alizade',
        password: 'User123!'
    },
    {
        id: 2,
        name: 'Admin',
        surname: '',
        rank: '',
        position: 'Admin',
        userName: 'admin',
        password: 'User123!'
    }
]

export const accountsType = [
    {
        id: 0,
        typeName: "Çapar istifadəçisi",
        department: true,
        father: false,
        name: false,
        phoneNumber: true,
        password: true,
        position: true,
        rank: true,
        surname: false,
        unit: true,
        userName: true,
        serialNumber: false,
        memory: false,
        brand: false
    },
    {
        id: 1,
        typeName: "İnternet istifadəçisi",
        department: true,
        father: true,
        name: true,
        phoneNumber: false,
        password: false,
        position: true,
        rank: true,
        surname: true,
        unit: true,
        userName: true,
        serialNumber: false,
        memory: false,
        brand: false
    },
    {
        id: 2,
        typeName: "Məlumat daşıyıcısı",
        department: true,
        father: true,
        name: false,
        phoneNumber: false,
        password: false,
        position: true,
        rank: true,
        surname: true,
        unit: true,
        userName: true,
        serialNumber: true,
        memory: true,
        brand: false
    },
    {
        id: 3,
        typeName: "mmu.edu.az",
        department: true,
        father: true,
        name: true,
        phoneNumber: false,
        password: false,
        position: true,
        rank: true,
        surname: false,
        unit: true,
        userName: true,
        serialNumber: false,
        memory: false,
        brand: false
    }
]


export const accountsRank = [
    {
        id: 0,
        rankName: "əsgər"
    },
    {
        id: 1,
        rankName: "gizir"
    },
    {
        id: 2,
        rankName: "leytenant"
    },
    {
        id: 3,
        rankName: "kapitan"
    },
    {
        id: 4,
        rankName: "mayor"
    },
    {
        id: 5,
        rankName: "polkovnik leytenant"
    }
]

export const accountsDepartments = [
    {
        id: 0,
        departmentDescription: "Müdafiə Nazirinin Katibliyi",
        departmentName: "MNK"
    },
    {
        id: 1,
        departmentDescription: "Quru Qoşunları",
        departmentName: "QQ"
    },
    {
        id: 2,
        departmentDescription: "545 - Kibertəhlükəsizlik xidməti",
        departmentName: "KTX"
    }
]

export const accountsUnits = [
    {
        id: 0,
        departmentsId: "0",
        unitDescription: "Müdafiə Nazirinin Katibliyi",
        unitName: "MNK"
    },
    {
        id: 1,
        departmentsId: "1",
        unitDescription: "Quru Qoşunları",
        unitName: "QQ"
    },
    {
        id: 2,
        departmentsId: "1",
        unitDescription: "777 h\h",
        unitName: "777"
    },
    {
        id: 3,
        departmentsId: "2",
        unitDescription: "545 - Kibertəhlükəsizlik xidməti",
        unitName: "KTX"
    },
    {
        id: 4,
        departmentsId: "2",
        unitDescription: "Kibertəhlükəsizlik Mərkəzi",
        unitName: "KTM"
    }
]

