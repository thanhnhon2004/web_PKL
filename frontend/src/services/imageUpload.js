// Upload ảnh lên Cloudinary, trả về URL
export const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "webpklmoto");
  // Nếu dùng folder riêng: formData.append("folder", "tenor");
  const res = await fetch("https://api.cloudinary.com/v1_1/derom0eh1/image/upload", {
    method: "POST",
    body: formData
  });
  const data = await res.json();
  return data.secure_url;
};
