function createSemesterInputs() {
  let n = Number(document.getElementById("semCount").value);
  let div = document.getElementById("semesters");
  div.innerHTML = "";

  for (let i = 1; i <= n; i++) {
    div.innerHTML += `
      <hr>
      Semester ${i} :
      SGPA <input type="number" step="0.01" class="sgpa">
      Credits <input type="number" class="credits">
    `;
  }
}

function calculateCGPA() {
  let sum = 0, credits = 0;

  document.querySelectorAll(".sgpa").forEach((s,i)=>{
    let sg = Number(s.value);
    let cr = Number(document.querySelectorAll(".credits")[i].value);
    sum += sg * cr;
    credits += cr;
  });

  document.getElementById("result").innerHTML =
    `<b>Final CGPA : ${(sum / credits).toFixed(2)}</b>`;
}
