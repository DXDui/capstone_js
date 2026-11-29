import Products from "./models/product.js";
import CartItem from "./models/cartItem.js";
import API from "./API/api.js";

const api = new API();

let productList = [];
// Lấy giỏ hàng từ LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function fetchListProduct() {
  const promise = api.getListProductAPI();
  promise
    .then(function (result) {
      console.log(result.data);
      productList = result.data;
      renderListProduct(result.data);
    })
    .catch(function (error) {
      console.log(error);
    });
}

export function getId(id) {
  return document.getElementById(id);
}

function renderListProduct(arr) {
  let content = "";

  for (let i = 0; i < arr.length; i++) {
    // Lấy sản phẩm tại vị trí i
    const product = arr[i];

    // Tạo giao diện cho từng sản phẩm
    content += `
            <div class="product-item">

                <img 
                    src="${product.img}" 
                    alt="${product.name}"
                    style="width: 200px; height: 200px; object-fit: contain;"
                >

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${Number(product.price).toLocaleString("vi-VN")} VNĐ
                </p>

                <p><b>Màn hình:</b> ${product.screen}</p>

                <p><b>Camera sau:</b> ${product.backCamera}</p>

                <p><b>Camera trước:</b> ${product.frontCamera}</p>

                <p><b>Mô tả:</b> ${product.desc}</p>

                <p><b>Loại:</b> ${product.type}</p>

                <button class="add-cart" onclick="addToCart('${product.id}')">
                    Thêm vào giỏ hàng
                </button>

            </div>
        `;
  }

  // Đưa giao diện vào HTML
  document.getElementById("productList").innerHTML = content;
}

// filter
function filterProduct(type) {
  let listFilter = [];

  if (type === "all") {
    listFilter = productList;
  } else {
    for (let i = 0; i < productList.length; i++) {
      const product = productList[i];

      if (product.type.toLowerCase() === type) {
        listFilter.push(product);
      }
    }
  }

  renderListProduct(listFilter);
}
window.filterProduct = filterProduct;

// add to cart
function addToCart(id) {
  // Tìm sản phẩm trong danh sách sản phẩm
  const product = productList.find(function (item) {
    return item.id == id;
  });

  if (!product) {
    alert("Không tìm thấy sản phẩm!");
    return;
  }

  // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
  const index = cart.findIndex(function (item) {
    return item.product.id == id;
  });

  if (index !== -1) {
    // Nếu đã có thì tăng số lượng
    cart[index].quantity++;
  } else {
    // Nếu chưa có thì tạo CartItem mới
    const cartItem = new CartItem(product, 1);

    // Thêm vào mảng cart
    cart.push(cartItem);
  }

  // Lưu giỏ hàng
  saveCart();

  // Cập nhật giao diện giỏ hàng
  renderCart();

  // Cập nhật số lượng giỏ hàng
  document.getElementById("cartCount").innerHTML = cart.length;

  alert("Đã thêm " + product.name + " vào giỏ hàng!");
}

window.addToCart = addToCart;

function openCart() {
  document.getElementById("cartModal").style.display = "flex";

  renderCart();
}
window.openCart = openCart;

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}
window.closeCart = closeCart;

function renderCart() {
  let content = "";
  let totalPrice = 0;
  let totalQuantity = 0;

  for (let i = 0; i < cart.length; i++) {
    const cartItem = cart[i];
    const product = cartItem.product;

    // Tính tiền của sản phẩm
    const itemPrice = product.price * cartItem.quantity;

    totalPrice += itemPrice;
    totalQuantity += cartItem.quantity;

    content += `
            <div class="cart-item">

                <img src="${product.img}" alt="${product.name}">

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p>
                        Giá:
                        ${Number(product.price).toLocaleString("vi-VN")} VNĐ
                    </p>

                    <p>
                        Thành tiền:
                        ${itemPrice.toLocaleString("vi-VN")} VNĐ
                    </p>

                    <div class="quantity-control">

                        <button onclick="changeQuantity('${product.id}', -1)">
                            -
                        </button>

                        <span>${cartItem.quantity}</span>

                        <button onclick="changeQuantity('${product.id}', 1)">
                            +
                        </button>

                    </div>

                </div>

                <button class="remove-btn"
                    onclick="removeCartItem('${product.id}')">
                    Xóa
                </button>

            </div>
        `;
  }

  if (cart.length === 0) {
    content = "<p>Giỏ hàng của bạn đang trống!</p>";
  }

  // Hiển thị danh sách giỏ hàng
  document.getElementById("cartList").innerHTML = content;

  // Hiển thị tổng tiền
  document.getElementById("totalPrice").innerHTML =
    totalPrice.toLocaleString("vi-VN") + " VNĐ";

  // Cập nhật số lượng trên nút giỏ hàng
  document.getElementById("cartCount").innerHTML = totalQuantity;
}

function changeQuantity(id, quantity) {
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

  saveCart();
  renderCart();
}
window.changeQuantity = changeQuantity;

function removeCartItem(id) {
  for (let i = 0; i < cart.length; i++) {
    const cartItem = cart[i];

    if (cartItem.product.id == id) {
      cart.splice(i, 1);

      break;
    }
  }

  saveCart();
  renderCart();
}
window.removeCartItem = removeCartItem;

function checkout() {
  // Kiểm tra giỏ hàng
  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }

  // Xác nhận thanh toán
  const result = confirm("Bạn có chắc chắn muốn thanh toán?");

  if (result) {
    // Đưa mảng cart về rỗng
    cart = [];

    // Xóa giỏ hàng trong LocalStorage
    localStorage.removeItem("cart");

    // Cập nhật giao diện
    renderCart();

    alert("Thanh toán thành công!");

    // Đóng Popup
    closeCart();
  }
}
window.checkout = checkout;

// logout
function logout() {
  sessionStorage.clear();
  window.location.href = "../../index.html";
}
window.logout = logout;

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

fetchListProduct();
renderCart();
