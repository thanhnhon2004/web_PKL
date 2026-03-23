// Debug: log giá trị biến môi trường khi khởi động
console.log('ENV:', {
  VNP_TMNCODE: process.env.VNP_TMNCODE,
  VNP_HASHSECRET: process.env.VNP_HASHSECRET,
  VNP_URL: process.env.VNP_URL,
  VNP_RETURNURL: process.env.VNP_RETURNURL
});
// VNPay helper for creating payment URL
const crypto = require('crypto');
const querystring = require('qs');

// Lấy cấu hình từ biến môi trường, cảnh báo nếu thiếu
const vnp_TmnCode = process.env.VNP_TMNCODE;
const vnp_HashSecret = process.env.VNP_HASHSECRET;
const vnp_Url = process.env.VNP_URL;
const vnp_ReturnUrl = process.env.VNP_RETURNURL;

if (!vnp_TmnCode || !vnp_HashSecret || !vnp_Url || !vnp_ReturnUrl) {
  console.warn('[VNPay] Thiếu cấu hình môi trường! Kiểm tra lại file .env.');
}

function createVNPayUrl({ amount, orderId, orderInfo, ipAddr }) {
  let vnp_Params = {};
  vnp_Params['vnp_Version'] = '2.1.0';
  vnp_Params['vnp_Command'] = 'pay';
  vnp_Params['vnp_TmnCode'] = vnp_TmnCode;
  vnp_Params['vnp_Locale'] = 'vn';
  vnp_Params['vnp_CurrCode'] = 'VND';
  vnp_Params['vnp_TxnRef'] = orderId;
  vnp_Params['vnp_OrderInfo'] = orderInfo;
  vnp_Params['vnp_OrderType'] = 'other';
  vnp_Params['vnp_Amount'] = amount * 100; // VNPay yêu cầu x100
  vnp_Params['vnp_ReturnUrl'] = vnp_ReturnUrl;
  vnp_Params['vnp_IpAddr'] = ipAddr;
  vnp_Params['vnp_CreateDate'] = new Date().toISOString().replace(/[-T:.Z]/g, '').slice(0, 14);

  // Chỉ ký các tham số chưa có vnp_SecureHash
  const sortedParams = sortObject(vnp_Params);
  const signData = querystring.stringify(sortedParams, { encode: false });
  console.log('signData:', signData);
  const hmac = crypto.createHmac('sha512', vnp_HashSecret);
  const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');
  // Thêm vnp_SecureHash vào object cuối cùng
  sortedParams['vnp_SecureHash'] = signed;
  // Log object cuối cùng gửi lên VNPay
  console.log('VNPay Params gửi lên:', sortedParams);
  return vnp_Url + '?' + querystring.stringify(sortedParams, { encode: true });
}

function sortObject(obj) {
  const sorted = {};
  const keys = Object.keys(obj).sort();
  for (let key of keys) {
    sorted[key] = obj[key];
  }
  return sorted;
}

module.exports = { createVNPayUrl };
