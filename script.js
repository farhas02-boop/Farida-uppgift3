let vip = true;
let age = 18;

document.getElementById("enterBtn").addEventListener("click", function () {
  age = Number(document.getElementById("ageInput").value);
  vip = document.getElementById("vipCheck").checked;

  if (vip) {
    alert("Welcome in my best VIP customer :)");
    return;
  }

  if (age >= 20) {
    alert("Access granted");
  } else {
    alert("Access denied");
  }
});
