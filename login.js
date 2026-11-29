const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Lấy dữ liệu từ form
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  const errorMessage = document.getElementById("errorMessage");

  // Tài khoản mẫu
  const accounts = [
    {
      username: "1",
      password: "1",
      role: "admin",
    },
    {
      username: "1",
      password: "1",
      role: "user",
    },
  ];

  // Kiểm tra tài khoản
  const account = accounts.find(function (item) {
    return (
      item.username === username &&
      item.password === password &&
      item.role === role
    );
  });

  if (account) {
    // Lưu thông tin đăng nhập
    sessionStorage.setItem("username", account.username);
    sessionStorage.setItem("role", account.role);

    // Chuyển trang theo quyền
    if (account.role === "admin") {
      window.location.href = "../admin/view/index.html";
    } else {
      window.location.href = "../user/view/index.html";
    }
  } else {
    errorMessage.innerHTML =
      "Tên đăng nhập, mật khẩu hoặc quyền không chính xác!";
  }
});
