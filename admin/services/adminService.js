import API from "../../API/api.js";

class AdminService {
  constructor() {
    this.api = new API();
  }

  // Lấy danh sách sản phẩm
  getListProduct() {
    return this.api.getListProductAPI();
  }

  // Lấy sản phẩm theo ID
  getProductById(id) {
    return this.api.getProductByIdAPI(id);
  }

  // Thêm sản phẩm
  addProduct(product) {
    return this.api.addProductAPI(product);
  }

  // Cập nhật sản phẩm
  updateProduct(product) {
    return this.api.updateProductAPI(product);
  }

  // Xóa sản phẩm
  deleteProduct(id) {
    return this.api.delProductAPI(id);
  }
}

export default AdminService;
