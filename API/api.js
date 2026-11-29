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
}

export default API;
