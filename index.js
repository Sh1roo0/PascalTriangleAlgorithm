function generate() {
const rows = document.getElementById("rows").value;
const triangleDiv = document.getElementById("triangle");
triangleDiv.innerHTML = "";


let triangle = [];


for (let i = 0; i < rows; i++) {
triangle[i] = [];
triangle[i][0] = 1;
triangle[i][i] = 1;


for (let j = 1; j < i; j++) {
triangle[i][j] = triangle[i-1][j-1] + triangle[i-1][j];
}


const rowDiv = document.createElement("div");
rowDiv.className = "row";


for (let j = 0; j <= i; j++) {
const span = document.createElement("span");
span.className = "number";
span.textContent = triangle[i][j];
rowDiv.appendChild(span);
}


triangleDiv.appendChild(rowDiv);
}
}