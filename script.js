// رسالة ترحيب عند الضغط على زر
function welcomeMessage() {
  alert("أهلا بك في موقعي الشخصي! 👋");
}

// معالجة نموذج التواصل
function submitForm(event) {
  event.preventDefault(); // لمنع إعادة تحميل الصفحة
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  alert(`شكراً لك ${name}!\nسوف نتواصل معك عبر البريد: ${email}`);
  
  // إعادة تعيين النموذج
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}