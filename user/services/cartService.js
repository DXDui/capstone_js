import localStorageService from "../../services/localStorageService.js";
import CartItem from "../../models/cartItem.js";

const CartService = {
  // Lấy giỏ hàng
  getCart() {
    return localStorageService.getCart();
  },

  // Lưu giỏ hàng
  saveCart(cart) {
    localStorageService.saveCart(cart);
  },

  clearCart() {
    localStorageService.clearCart();
  },

  // Thêm sản phẩm vào giỏ hàng
  addToCart(cart, product) {
    const index = cart.findIndex(function (item) {
      return item.product.id == product.id;
    });

    if (index !== -1) {
      // Sản phẩm đã tồn tại thì tăng số lượng
      cart[index].quantity++;
    } else {
      // Sản phẩm chưa tồn tại thì thêm mới
      const cartItem = new CartItem(product, 1);
      cart.push(cartItem);
    }

    this.saveCart(cart);
  },

  // Thay đổi số lượng sản phẩm
  changeQuantity(cart, id, quantity) {
    for (let i = 0; i < cart.length; i++) {
      const cartItem = cart[i];

      if (cartItem.product.id == id) {
        cartItem.quantity += quantity;

        // Nếu số lượng bằng 0 thì xóa sản phẩm
        if (cartItem.quantity <= 0) {
          cart.splice(i, 1);
        }

        break;
      }
    }

    // Lưu lại giỏ hàng
    this.saveCart(cart);
  },
};

export default CartService;
