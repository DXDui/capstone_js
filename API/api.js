class API {
  getListProductAPI() {
    const url = "https://6afc40cb892984c4494b3661.mockapi.io/api/Product";
    const promise = axios({
      url: url,
      method: "GET",
    });

    return promise;
  }

  addProductAPI(product) {
    return axios({
      url: "https://6afc40cb892984c4494b3661.mockapi.io/api/Product",
      method: "POST",
      data: product,
    });
  }

  delProductAPI(id) {
    return axios({
      url: `https://6afc40cb892984c4494b3661.mockapi.io/api/Product/${id}`,
      method: "DELETE",
    });
  }

  getProductByIdAPI(id) {
    return axios({
      url: `https://6afc40cb892984c4494b3661.mockapi.io/api/Product/${id}`,
      method: "GET",
    });
  }

  updateProductAPI(product) {
    return axios({
      url: `https://6afc40cb892984c4494b3661.mockapi.io/api/Product/${product.id}`,
      method: "PUT",
      data: product,
    });
  }
}

export default API;
