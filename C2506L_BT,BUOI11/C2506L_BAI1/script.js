const students = [
  { name: "An", age: 20 },
  { name: "Bình", age: 21 },
  { name: "Châu", age: 20 },
  { name: "Dũng", age: 22 }
];

const grouped = students.reduce((acc, student) => {
  if (!acc[student.age]) {
    acc[student.age] = [];
  }
  acc[student.age].push(student.name);
  return acc;
}, {});

const resultDiv = document.getElementById("result");
for (let age in grouped) {
  const p = document.createElement("p");
  p.textContent = `Tuổi ${age}: ${grouped[age].join(", ")}`;
  resultDiv.appendChild(p);
}
