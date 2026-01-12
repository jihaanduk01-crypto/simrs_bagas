function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  document.getElementById(pageId).classList.add('active');
}

function logout() {
  localStorage.removeItem("login");
  window.location.href = "login.html";
}
