class CartController {
  constructor(cartService, productList) {
    this.cartService = cartService;
    this.cartList = this.cartService.getCart();
    this.productList = productList;
  }

  // Mở giỏ hàng
  openCart() {
    document.getElementById("cartModal").style.display = "flex";
    this.renderCart();
  }

  closeCart() {
    document.getElementById("cartModal").style.display = "none";
  }

  addToCart(id) {
    // Tìm sản phẩm trong danh sách sản phẩm
    const product = this.productList.find(function (item) {
      return item.id == id;
    });

    if (!product) {
      alert("Không tìm thấy sản phẩm!");
      return;
    }

    // Gọi Service thêm sản phẩm vào giỏ hàng
    this.cartService.addToCart(this.cartList, product);

    // Cập nhật giao diện giỏ hàng
    this.renderCart();

    // Thông báo
    alert("Đã thêm " + product.name + " vào giỏ hàng!");
  }

  // Xóa sản phẩm khỏi giỏ hàng
  removeCartItem(id) {
    for (let i = 0; i < this.cartList.length; i++) {
      const cartItem = this.cartList[i];

      if (cartItem.product.id == id) {
        this.cartList.splice(i, 1);
        break;
      }
    }

    this.cartService.saveCart(this.cartList);
    this.renderCart();
  }

  // Thanh toán
  checkout() {
    if (this.cartList.length === 0) {
      alert("Giỏ hàng đang trống!");
      return;
    }

    const result = confirm("Bạn có chắc chắn muốn thanh toán?");

    if (result) {
      this.cartList = [];

      this.cartService.clearCart();

      this.renderCart();

      alert("Thanh toán thành công!");

      this.closeCart();
    }
  }

  renderCart() {
    let content = "";
    let totalPrice = 0;
    let totalQuantity = 0;

    for (let i = 0; i < this.cartList.length; i++) {
      const cartItem = this.cartList[i];
      const product = cartItem.product;

      const itemPrice = product.price * cartItem.quantity;

      totalPrice += itemPrice;
      totalQuantity += cartItem.quantity;

      content += `
            <div class="cart-item">
                <img src="${product.img}" alt="${product.name}">

                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <p>Giá: ${Number(product.price).toLocaleString("vi-VN")} VNĐ</p>
                    <p>Thành tiền: ${itemPrice.toLocaleString("vi-VN")} VNĐ</p>

                    <button onclick="changeQuantity('${product.id}', -1)">-</button>
                    <span>${cartItem.quantity}</span>
                    <button onclick="changeQuantity('${product.id}', 1)">+</button>
                </div>

                <button onclick="removeCartItem('${product.id}')">Xóa</button>
            </div>
        `;
    }

    if (this.cartList.length === 0) {
      content = "<p>Giỏ hàng của bạn đang trống!</p>";
    }

    document.getElementById("cartList").innerHTML = content;

    document.getElementById("totalPrice").innerHTML =
      totalPrice.toLocaleString("vi-VN") + " VNĐ";

    document.getElementById("cartCount").innerHTML = totalQuantity;
  }

  changeQuantity(id, quantity) {
    // Gọi Service xử lý dữ liệu
    this.cartService.changeQuantity(this.cartList, id, quantity);

    // Render lại giao diện
    this.renderCart();
  }
}

export default CartController;
