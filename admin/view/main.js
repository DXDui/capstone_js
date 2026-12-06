import AdminService from "../services/adminService.js";
import AdminController from "../controller/adminController.js";

// Khởi tạo Service
const adminService = new AdminService();

// Khởi tạo Controller
const adminController = new AdminController(adminService);

// Lấy danh sách sản phẩm khi mở trang
adminController.fetchListProduct();

// Kết nối các hàm với HTML
window.handleEdit = (id) => {
  adminController.handleEdit(id);
};

window.handleDel = (id) => {
  adminController.handleDel(id);
};

window.openAddModal = () => {
  adminController.openAddModal();
};

window.handleSubmit = () => {
  adminController.handleSubmit();
};

window.closeModal = () => {
  adminController.closeModal();
};

window.logout = () => {
  adminController.logout();
};

// Tìm kiếm sản phẩm
document.getElementById("searchProduct").addEventListener("input", function () {
  adminController.searchProduct(this.value);
});

// Sắp xếp sản phẩm
document.getElementById("sortPrice").addEventListener("change", function () {
  adminController.sortProductByPrice(this.value);
});
