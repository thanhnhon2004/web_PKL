import API from "./api";

export const getOrderDetails = async (MaDH) => {
  const res = await API.get(`/chitietdonhang/${MaDH}`);
  return res.data;
};
