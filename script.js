
const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('error');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  // اسم المستخدم وكلمة السر بسيطة للتجربة
  if(username === "Noor_Consulting" && password === "1$2*n") {
    window.location.href = "home.html"; // إذا صح، روح للصفحة الرئيسية
  } else {
    errorMsg.textContent = "اسم المستخدم أو كلمة السر غير صحيحة";
  }
});

