function addSubject() {
  const d = document.createElement("div");
  d.className = "subject-box";
  d.innerHTML = `
    Subject: <input class="name">
    Credits: <input type="number" class="credits"><br><br>

    Scheme:
    <select class="scheme" onchange="toggleCustom(this)">
      <option value="70" selected>70 + 80</option>
      <option value="100">100 + 100</option>
      <option value="50">50 + 50</option>
      <option value="custom">Custom</option>
    </select>

    <span class="custom" style="display:none">
      Int Max <input type="number" class="intMax" value="70">
      Ext Max <input type="number" class="extMax" value="80">
    </span>
    <br><br>

    Internals:
    <input class="internal" placeholder="12+14+10" oninput="calcInternal(this)">
    <span class="sum"></span>

    Externals:
    <input type="number" class="external">
  `;
  document.getElementById("subjects").appendChild(d);
}

function toggleCustom(sel) {
  sel.parentElement.querySelector(".custom").style.display =
    sel.value === "custom" ? "inline" : "none";
}

function calcInternal(inp) {
  if (!/^[0-9+]*$/.test(inp.value)) {
    inp.value = inp.value.slice(0, -1);
    return;
  }
  let sum = inp.value
    .split("+")
    .filter(x => x)
    .reduce((a, b) => a + Number(b), 0);

  inp.dataset.sum = sum;
  inp.nextElementSibling.innerText = "= " + sum;
}

function calculateSGPA() {
  let totalCredits = 0;
  let totalPoints = 0;

  let table = `
    <h3>SGPA Result</h3>
    <table>
      <tr>
        <th>Subject</th>
        <th>Percentage</th>
        <th>Grade Point</th>
        <th>Letter Grade</th>
        <th>Performance</th>
      </tr>
  `;

  document.querySelectorAll(".subject-box").forEach(box => {
    let name = box.querySelector(".name").value || "Subject";
    let credits = Number(box.querySelector(".credits").value);
    let internal = Number(box.querySelector(".internal").dataset.sum || 0);
    let external = Number(box.querySelector(".external").value);

    let scheme = box.querySelector(".scheme").value;
    let intMax = 70, extMax = 80;

    if (scheme === "100") { intMax = 100; extMax = 100; }
    if (scheme === "50")  { intMax = 50;  extMax = 50; }
    if (scheme === "custom") {
      intMax = Number(box.querySelector(".intMax").value);
      extMax = Number(box.querySelector(".extMax").value);
    }

    let pass = isPassed(internal, external, intMax, extMax);
    let percentage = ((internal + external) / (intMax + extMax)) * 100;
    let grade = getGrade(percentage);

    table += `
      <tr>
        <td>${name}</td>
        <td>${percentage.toFixed(2)}%</td>
        <td>${grade.gp}</td>
        <td>${grade.lg}</td>
        <td class="${pass ? 'pass' : 'fail'}">${grade.perf}</td>
      </tr>
    `;

    if (pass && credits > 0) {
      totalCredits += credits;
      totalPoints += credits * grade.gp;
    }
  });

  table += `</table>`;

  let sgpa = (totalPoints / totalCredits).toFixed(2);
  table += `<h3>Final SGPA : ${sgpa}</h3>`;

  localStorage.setItem("sgpaResult", table);
  window.location.href = "result.html";
}
