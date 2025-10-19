// Lấy tấm thiệp
const card = document.querySelector('.greeting-card');
// Lấy phần nội dung bên trong
const messageContent = document.querySelector('.message-content');

// Lời chúc NGUYÊN GỐC (giữ 100% định dạng)
const fullMessage = "from hiu to hazel<br>hi<br><br>chúc b tui 20/10 vui, hạnh phúc. chúc cho những dự định và các kì thi sắp tới của b thuận lợi và đạt được kết quả tốt nhất nhé. chayoo!!!!!";

// 1. Chèn lời chúc vào mặt trong của thiệp
messageContent.innerHTML = fullMessage;

// 2. Thêm sự kiện click để lật thiệp
card.addEventListener('click', () => {
  // Thêm/Xóa class 'open'
  card.classList.toggle('open');
});