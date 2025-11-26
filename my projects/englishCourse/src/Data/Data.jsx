export const courseData = [
    {
        id: "1",
        name: 'name of item',
        levelName: 'L1',
        teachers: ["Ali", "Ahmed", "Nargiz", "Arzu"],
        month: [3, 6, 12, 18],
        dayInWeek: [2, 3],
        amount: 100
    },
    {
        id: "2",
        name: 'name of item',
        levelName: 'L2',
        teachers: ["Ali", "Ahmed", "Nargiz", "Arzu"],
        month: [3, 6, 12, 18],
        dayInWeek: [2, 3],
        amount: 100
    },
    {
        id: "3",
        name: 'name of item',
        levelName: 'L3',
        teachers: ["Ali", "Ahmed", "Nargiz", "Arzu"],
        month: [3, 6, 12, 18],
        dayInWeek: [2, 3],
        amount: 100
    },
    {
        id: "4",
        name: 'name of item',
        levelName: 'L4',
        teachers: ["Ali", "Ahmed", "Nargiz", "Arzu"],
        month: [3, 6, 12, 18],
        dayInWeek: [2, 3],
        amount: 100
    }
]

export const teachers = [
    {
        id: 1,
        nameOfTeacher: "Ali"
    },
    {
        id: 2,
        nameOfTeacher: "Ahmed"
    },
    {
        id: 3,
        nameOfTeacher: "Nargiz"
    },
    {
        id: 4,
        nameOfTeacher: "Arzu"
    }
]

export const newsData = [
    {
        id: 1,
        name: 'new L5',
        paragraph: 'Thousands of teenagers across the UK will have school lessons in mindfulness in an experiment designed to see if it can protect against mental illness.',
        date: '01.09.2025',
        img: 'https://www.law.virginia.edu/system/files/news/sum17/jag-classroom-830.jpg'
    },
    {
        id: 2,
        name: 'new L6',
        paragraph: 'Thousands of teenagers across the UK will have school lessons in mindfulness in an experiment designed to see if it can protect against mental illness.',
        date: '01.09.2025',
        img: 'https://www.law.virginia.edu/system/files/news/sum17/jag-classroom-830.jpg'
    },
    {
        id: 3,
        name: 'new L7',
        paragraph: 'Thousands of teenagers across the UK will have school lessons in mindfulness in an experiment designed to see if it can protect against mental illness.',
        date: '01.09.2025',
        img: 'https://www.law.virginia.edu/system/files/news/sum17/jag-classroom-830.jpg'
    },
    {
        id: 4,
        name: 'new L8',
        paragraph: 'Thousands of teenagers across the UK will have school lessons in mindfulness in an experiment designed to see if it can protect against mental illness.',
        date: '01.09.2025',
        img: 'https://www.law.virginia.edu/system/files/news/sum17/jag-classroom-830.jpg'
    },
    {
        id: 5,
        name: 'new L9',
        paragraph: 'Thousands of teenagers across the UK will have school lessons in mindfulness in an experiment designed to see if it can protect against mental illness.',
        date: '01.09.2025',
        img: 'https://www.law.virginia.edu/system/files/news/sum17/jag-classroom-830.jpg'
    },
    {
        id: 6,
        name: 'new L10',
        paragraph: 'Thousands of teenagers across the UK will have school lessons in mindfulness in an experiment designed to see if it can protect against mental illness.',
        date: '01.09.2025',
        img: 'https://www.law.virginia.edu/system/files/news/sum17/jag-classroom-830.jpg'
    },
    {
        id: 7,
        name: 'new L11',
        paragraph: 'Thousands of teenagers across the UK will have school lessons in mindfulness in an experiment designed to see if it can protect against mental illness.',
        date: '01.09.2025',
        img: 'https://www.law.virginia.edu/system/files/news/sum17/jag-classroom-830.jpg'
    }
].reverse()

export const myUsers = localStorage.getItem('myData') ? JSON.parse(localStorage.getItem('myData')) : []