class ProductController {
  constructor(productService) {
    this.productService = productService;
  }

  fetchListProduct() {
    this.productService
      .getListProduct()
      .then((productList) => {
        this.renderListProduct(productList);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  filterProduct(type) {
    const listFilter = this.productService.filterProduct(type);
    this.renderListProduct(listFilter);
  }

  renderListProduct(arr) {
    let content = "";

    for (let i = 0; i < arr.length; i++) {
      const product = arr[i];

      content += `
                <div class="product-item">
                    <img src="${product.img}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>${Number(product.price).toLocaleString("vi-VN")} VNĐ</p>
                    <button onclick="addToCart('${product.id}')">
                        Thêm vào giỏ hàng
                    </button>
                </div>
            `;
    }

    document.getElementById("productList").innerHTML = content;
  }
}

export default ProductController;
