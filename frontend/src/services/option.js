import API from "./api";

export const getAllCategories = async () => {
  const res = await API.get("/danhmuc");
  return res.data;
};

export const getAllBrands = async () => {
  const res = await API.get("/thuonghieu");
  return res.data;
};
