const arr = [1, 2, 3, 2, 4, 2, 5, 3, 3, 3, 2];

// Đếm số lần xuất hiện
const count = arr.reduce((acc, num) => {
  acc[num] = (acc[num] || 0) + 1;
  return acc;
}, {});

// In ra màn hình
const resultDiv = document.getElementById("result");
for (let num in count) {
  const p = document.createElement("p");
  p.textContent = `Số ${num} xuất hiện ${count[num]} lần`;
  resultDiv.appendChild(p);
}

