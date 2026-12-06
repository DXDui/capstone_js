const localStorageService = {
  // Lấy giỏ hàng
  getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  },

  // Lưu giỏ hàng
  saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  },

  // Xóa giỏ hàng
  clearCart() {
    localStorage.removeItem("cart");
  },
};

export default localStorageService;
