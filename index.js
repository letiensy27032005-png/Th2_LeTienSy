const express = require('express');
const app = express();

// Cho phép truy cập tài nguyên tĩnh trong thư mục public
app.use(express.static('public'));

// Route cho trang chủ
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Lắng nghe tại port 4000
app.listen(4000, () => {
  console.log('Server chạy tại http://localhost:4000');
});

