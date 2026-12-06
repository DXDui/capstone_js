import CartService from "./user/services/cartService.js";
import CartController from "./user/controller/cartController.js";

import ProductService from "./user/services/productService.js";
import ProductController from "./user/controller/productController.js";

const cartService = CartService;
const cartController = new CartController(cartService, []);

const productService = new ProductService();
const productController = new ProductController(productService);

productService
  .getListProduct()
  .then(function (result) {
    // console.log("Dữ liệu API:", result);

    productController.productList = result;

    // Cập nhật productList cho CartController
    cartController.productList = result;

    productController.renderListProduct(result);
  })
  .catch(function (error) {
    console.log(error);
  });

// logout
window.logout = function () {
  sessionStorage.clear();
  window.location.href = "../../index.html";
};

window.addToCart = (id) => {
  cartController.addToCart(id);
};

// Đưa hàm ra window để HTML gọi được
window.filterProduct = (type) => {
  productController.filterProduct(type);
};

window.changeQuantity = (id, quantity) => {
  cartController.changeQuantity(id, quantity);
};

// Kết nối các hàm với HTML
window.openCart = () => cartController.openCart();

window.closeCart = () => cartController.closeCart();

window.removeCartItem = (id) => {
  cartController.removeCartItem(id);
};

window.checkout = () => cartController.checkout();

productController.fetchListProduct();
cartController.renderCart();
