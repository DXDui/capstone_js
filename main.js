// import Products from "./models/product.js";
import API from "./API/api.js";

const api = new API();

let productList = [];
let cart = [];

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

                <img src="${product.img}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${Number(product.price).toLocaleString("vi-VN")} VNĐ
                </p>

                <p><b>Màn hình:</b> ${product.screen}</p>

                <p><b>Camera sau:</b> ${product.backCamera}</p>

                <p><b>Camera trước:</b> ${product.frontCamera}</p>

                <p><b>Mô tả:</b> ${product.desc}</p>

                <p><b>Loại:</b> ${product.type}</p>

                <button class="add-cart" onclick="addToCart(${productList.indexOf(product)})">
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
function addToCart(index) {
  const product = productList[index];

  if (product) {
    cart.push(product);

    // Cập nhật số lượng giỏ hàng
    document.getElementById("cartCount").innerHTML = cart.length;

    alert("Đã thêm " + product.name + " vào giỏ hàng!");
  }
}
window.addToCart = addToCart;

// logout
function logout() {
  sessionStorage.clear();
  window.location.href = "./index.html";
}
window.logout = logout;

document.getElementById("cartButton").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }

  let content = "SẢN PHẨM TRONG GIỎ HÀNG:\n\n";

  for (let i = 0; i < cart.length; i++) {
    const product = cart[i];

    content +=
      i +
      1 +
      ". " +
      product.name +
      " - " +
      Number(product.price).toLocaleString("vi-VN") +
      " VNĐ\n";
  }

  alert(content);
});

fetchListProduct();
