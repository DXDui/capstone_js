import Product from "../../models/product.js";

class AdminController {
  constructor(adminService) {
    this.adminService = adminService;
    this.productList = [];
    this.editId = null;

    this.searchKeyword = "";
    this.sortType = "";
  }

  // Lấy danh sách sản phẩm
  fetchListProduct() {
    this.adminService
      .getListProduct()
      .then((result) => {
        this.productList = result.data;
        this.renderListProduct(this.productList);
      })
      .catch((error) => {
        console.log(error);
        alert("Không thể lấy danh sách sản phẩm!");
      });
  }

  // Render danh sách sản phẩm
  renderListProduct(data) {
    let content = "";

    data.forEach((product, index) => {
      content += `
                <tr>
                    <td>${index + 1}</td>

                    <td>${product.name}</td>

                    <td>
                        ${Number(product.price).toLocaleString("vi-VN")} VNĐ
                    </td>

                    <td>
                        <img
                            src="${product.img}"
                            alt="${product.name}"
                            class="product-image"
                        />
                    </td>

                    <td>${product.type || ""}</td>
                    <td>${product.desc || ""}</td>

                    <td>
                        <button
                            class="btn-edit"
                            onclick="handleEdit('${product.id}')">
                            Sửa
                        </button>

                        <button
                            class="btn-delete"
                            onclick="handleDel('${product.id}')">
                            Xóa
                        </button>
                    </td>
                </tr>
            `;
    });

    if (data.length === 0) {
      content = `
                <tr>
                    <td colspan="6" class="empty-message">
                        Chưa có sản phẩm nào!
                    </td>
                </tr>
            `;
    }

    document.getElementById("tblDanhSachSP").innerHTML = content;
  }

  // Mở modal thêm sản phẩm
  openAddModal() {
    this.editId = null;

    document.getElementById("modalTitle").innerHTML = "Thêm sản phẩm";

    document.getElementById("productForm").reset();

    document.getElementById("btnSubmit").innerHTML = "Thêm sản phẩm";

    document.getElementById("LoaiSP").value = "";

    document.getElementById("productModal").style.display = "flex";
  }

  // Mở modal chỉnh sửa
  handleEdit(id) {
    this.adminService
      .getProductById(id)
      .then((result) => {
        const product = result.data;

        this.editId = id;

        document.getElementById("modalTitle").innerHTML = "Chỉnh sửa sản phẩm";

        document.getElementById("TenSP").value = product.name;
        document.getElementById("GiaSP").value = product.price;
        document.getElementById("HinhSP").value = product.img;
        document.getElementById("MoTa").value = product.desc || "";
        document.getElementById("LoaiSP").value = product.type || "";

        document.getElementById("btnSubmit").innerHTML = "Cập nhật";

        document.getElementById("productModal").style.display = "flex";
      })
      .catch((error) => {
        console.log(error);
        alert("Không thể lấy thông tin sản phẩm!");
      });
  }

  // Lấy thông tin từ input
  getInfoProduct(id) {
    const name = document.getElementById("TenSP").value.trim();
    const priceInput = document.getElementById("GiaSP").value.trim();
    const price = Number(priceInput);
    const image = document.getElementById("HinhSP").value.trim();
    const description = document.getElementById("MoTa").value.trim();
    const type = document.getElementById("LoaiSP").value;

    // 1. Kiểm tra tên
    if (!name) {
      alert("Vui lòng nhập tên sản phẩm!");
      return null;
    }

    // 2. Kiểm tra giá
    if (!priceInput || !Number.isFinite(price) || price <= 0) {
      alert("Giá sản phẩm phải là số lớn hơn 0!");
      return null;
    }

    // 3. Kiểm tra hình ảnh
    if (!image) {
      alert("Vui lòng nhập URL hình ảnh!");
      return null;
    }

    try {
      const url = new URL(image);

      if (url.protocol !== "http:" && url.protocol !== "https:") {
        alert("URL hình ảnh không hợp lệ!");
        return null;
      }
    } catch (error) {
      alert("URL hình ảnh không hợp lệ!");
      return null;
    }

    // 4. Kiểm tra mô tả
    if (!description) {
      alert("Vui lòng nhập mô tả sản phẩm!");
      return null;
    }

    // 5. Kiểm tra dòng máy
    if (!["samsung", "iphone"].includes(type)) {
      alert("Vui lòng chọn dòng máy!");
      return null;
    }

    // 6. Tạo đối tượng sản phẩm
    const product = {
      id: id,
      name: name,
      price: price,
      img: image,
      desc: description,
      type: type,
    };

    return product;
  }

  // Thêm hoặc cập nhật sản phẩm
  handleSubmit() {
    const product = this.getInfoProduct(this.editId);

    console.log("editId:", this.editId);
    console.log("product:", product);

    if (!product) {
      return;
    }

    if (this.editId !== null) {
      this.adminService
        .updateProduct(product)
        .then(() => {
          alert("Cập nhật sản phẩm thành công!");
          this.closeModal();
          this.fetchListProduct();
        })
        .catch((error) => {
          console.log(error);
          alert("Cập nhật sản phẩm thất bại!");
        });
    } else {
      this.adminService
        .addProduct(product)
        .then(() => {
          alert("Thêm sản phẩm thành công!");
          this.closeModal();
          this.fetchListProduct();
        })
        .catch((error) => {
          console.log(error);
          alert("Thêm sản phẩm thất bại!");
        });
    }
  }

  // Xóa sản phẩm
  handleDel(id) {
    const result = confirm("Bạn có chắc chắn muốn xóa sản phẩm này?");

    if (!result) {
      return;
    }

    this.adminService
      .deleteProduct(id)
      .then(() => {
        alert("Xóa sản phẩm thành công!");
        this.fetchListProduct();
      })
      .catch((error) => {
        console.log(error);
        alert("Xóa sản phẩm thất bại!");
      });
  }

  // Đóng modal
  closeModal() {
    document.getElementById("productModal").style.display = "none";
    document.getElementById("productForm").reset();
    this.editId = null;
  }

  // Đăng xuất
  logout() {
    sessionStorage.clear();
    window.location.href = "../../index.html";
  }

  filterAndSortProduct() {
    let result = [...this.productList];

    // 1. Tìm kiếm theo tên
    if (this.searchKeyword) {
      result = result.filter((product) => {
        return product.name
          .toLowerCase()
          .includes(this.searchKeyword.toLowerCase());
      });
    }

    // 2. Sắp xếp theo giá
    if (this.sortType === "asc") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (this.sortType === "desc") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    // 3. Hiển thị kết quả
    this.renderListProduct(result);
  }

  searchProduct(keyword) {
    this.searchKeyword = keyword.trim();
    this.filterAndSortProduct();
  }

  sortProductByPrice(type) {
    this.sortType = type;
    this.filterAndSortProduct();
  }
}

export default AdminController;
