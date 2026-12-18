
// Exercise 1: let and const

const students = [
    { name: "Adam", grade: 16 },
    { name: "Sara", grade: 18 },
    { name: "Youssef", grade: 9 }
];

let filteredStudents = [...students];


// Exercise 2: Template Literals

const welcomeMessage = (name) => {
    return `Welcome ${name} to Student Manager!`;
};

console.log(welcomeMessage("Adam"));


// Exercise 3: Arrow Functions

const calculateAverage = (grades) => {
    if (grades.length === 0) return 0;

    let total = 0;

    for (const grade of grades) {
        total += grade;
    }

    return total / grades.length;
};


// Exercise 4: Default Parameters

const createStudent = (name = "Unknown", grade = 0) => {
    return { name, grade };
};


// Exercise 5: Object Destructuring

const showStudent = ({ name, grade }) => {
    console.log(`${name}: ${grade}/20`);
};


// Exercise 6: Array Destructuring

const firstStudent = students[0];

const [firstName, firstGrade] = [
    firstStudent.name,
    firstStudent.grade
];

console.log(firstName, firstGrade);


// Exercise 7: Spread Operator

const addStudentToArray = (student) => {
    return [...students, student];
};


// Exercise 8: Rest Parameters

const calculateTotal = (...numbers) => {
    return numbers.reduce((total, number) => total + number, 0);
};


// Exercise 9: for...of

const displayStudents = () => {
    const list = document.getElementById("studentsList");
    list.innerHTML = "";

    for (const student of filteredStudents) {
        const studentElement = document.createElement("div");
        studentElement.className = "student";

        const info = document.createElement("span");
        info.textContent = `${student.name} - ${student.grade}/20`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            const index = students.indexOf(student);

            if (index !== -1) {
                students.splice(index, 1);
            }

            filteredStudents = [...students];
            displayStudents();
            updateStatistics();
        });

        studentElement.append(info, deleteButton);
        list.appendChild(studentElement);
    }
};


// Exercise 10: find()

const searchStudent = (name) => {
    return students.find(student =>
        student.name.toLowerCase() === name.toLowerCase()
    );
};


// Exercise 11: map() and filter()

const getStudentNames = () => {
    return students.map(student => student.name);
};

const getSuccessfulStudents = () => {
    return students.filter(student => student.grade >= 10);
};


// Exercise 12: Object Property Shorthand

const updateStatistics = () => {
    const total = students.length;

    const grades = students.map(student => student.grade);

    const average = calculateAverage(grades);

    const successful = getSuccessfulStudents();

    document.getElementById("totalStudents").textContent = total;

    document.getElementById("averageGrade").textContent =
        average.toFixed(2);

    document.getElementById("successCount").textContent =
        successful.length;
};


// Add Student

document.getElementById("addBtn").addEventListener("click", () => {

    const name = document.getElementById("studentName").value.trim();

    const grade = Number(document.getElementById("studentGrade").value);

    if (!name || document.getElementById("studentGrade").value === "") {
        alert("Please enter the name and grade.");
        return;
    }

    if (grade < 0 || grade > 20 || !Number.isFinite(grade)) {
        alert("Grade must be between 0 and 20.");
        return;
    }

    const newStudent = createStudent(name, grade);

    students.push(newStudent);

    filteredStudents = [...students];

    document.getElementById("studentName").value = "";
    document.getElementById("studentGrade").value = "";

    displayStudents();
    updateStatistics();
});


// Search Student

document.getElementById("searchInput").addEventListener("input", (event) => {

    const searchValue = event.target.value.toLowerCase();

    filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue)
    );

    displayStudents();
});


// Show Successful Students

document.getElementById("successBtn").addEventListener("click", () => {

    filteredStudents = getSuccessfulStudents();

    displayStudents();
});


// Show All Students

document.getElementById("allBtn").addEventListener("click", () => {

    filteredStudents = [...students];

    displayStudents();
});


// Initial Display

displayStudents();
updateStatistics();
