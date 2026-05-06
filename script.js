let input = document.getElementById("birthDateInput");
let btn = document.getElementById("calcBtn");
let years = document.getElementById("yearTxt");
let months = document.getElementById("monthTxt");
let days = document.querySelector(".dayTxt");
let resultBox = document.querySelector(".date-result");


btn.onclick = function () {
  if (input.value === "") {
    Swal.fire({
  title: "your age",
  text: "you must enter your date of birth",
  icon: "error"
});
    return;
  }

  let birth = new Date(input.value);
  let today = new Date();

  if (birth > today) {
     Swal.fire({
  title: "your age",
  text: "please enter valid date",
  icon: "error"
});
    input.value = "";
    return;
  }

  let y = today.getFullYear() - birth.getFullYear();
  let m = today.getMonth() - birth.getMonth();
  let d = today.getDate() - birth.getDate();

  if (m < 0) {
    y--;
    m += 12;
  }
  if (d < 0) {
    m--;
    let prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    d += prevMonthDays;
    if (m < 0) {
      m += 12;
      y--;
    }
  }

  input.value = "";
  resultBox.classList.remove("hidden");
  years.textContent = y;
  months.textContent = m;
  days.textContent = d;
};