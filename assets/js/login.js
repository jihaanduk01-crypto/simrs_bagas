function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost/simrs-api/auth/login.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: username,
      password: password
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      localStorage.setItem("login", "true");
      window.location.href = "dashboard.html";
    } else {
      alert("Username atau password salah");
    }
  })
  .catch(err => {
    console.error(err);
    alert("Server tidak terhubung");
  });
}
