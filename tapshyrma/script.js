function checkLogin() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const result = document.getElementById("result");


if (username === "admin" && password === "1234") {
    result.innerText = "✅ Кош келдиңиз, админ!";
    result.style.color = "green";

  } else if (username === "guest" && password === "4321") {
    result.innerText = "👋 Салам, конок!";
    result.style.color = "blue";

  } else {
    result.innerText = "❌ Логин же сырсөз туура эмес!";
    result.style.color = "red";
  }
}