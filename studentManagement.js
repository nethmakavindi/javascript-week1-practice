const students = [
    {
        name:"Nethma",
        course:"HNDIT",
        isActive: true,
    },
    {
        name:"Kasun",
        course:"HNDIT",
        isActive:false,
    },
    {
        name:"Amali",
        course:"HNDIT",
        isActive:true,
    },
    
];
students.forEach(function(student) {
  if (student.isActive === true) {
    console.log(student.name);
  }
});

