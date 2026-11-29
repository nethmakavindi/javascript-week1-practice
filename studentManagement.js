const students = [
  { name: "Nethma", course: "HNDIT", isActive: true },
  { name: "Kasun", course: "HNDIT", isActive: false },
  { name: "Amali", course: "HNDIT", isActive: true },
];



// Aluth Arrow Function practice
const showStudent = (student) => {
  console.log(student.name);
  console.log(student.course);
};

showStudent(students[0]);