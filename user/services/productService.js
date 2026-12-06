import API from "../../API/api.js";

class ProductService {
  constructor() {
    this.api = new API();
    this.productList = [];
  }

  getListProduct() {
    return this.api.getListProductAPI().then(
      function (result) {
        this.productList = result.data;
        return this.productList;
      }.bind(this),
    );
  }

  filterProduct(type) {
    let listFilter = [];

    if (type === "all") {
      listFilter = this.productList;
    } else {
      for (let i = 0; i < this.productList.length; i++) {
        const product = this.productList[i];

        if (product.type.toLowerCase() === type.toLowerCase()) {
          listFilter.push(product);
        }
      }
    }

    return listFilter;
  }

  renderListProduct(arr) {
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
}

export default ProductService;
