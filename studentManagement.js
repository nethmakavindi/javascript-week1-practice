const student = {
  name: "Nethma",
  course: "HNDIT"
};

const greetStudent = (student) => {
  console.log(`Hello ${student.name}. Welcome to ${student.course}!`);
};

greetStudent(student);