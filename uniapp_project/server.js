const express = require('express');
const path = require('path');
const cors = require('cors');
const app = express();
const port = 3000;

// 允许跨域访问
app.use(cors());

// 静态资源托管
// 假设 assets 文件夹在项目根目录的上一级，或者根据实际情况调整
// 这里我们将托管整个 Wei Way AI 目录下的 assets
const assetsPath = path.join(__dirname, '../assets');
app.use('/assets', express.static(assetsPath));

app.listen(port, () => {
  console.log(`静态资源服务器已启动: http://localhost:${port}`);
  console.log(`资源路径指向: ${assetsPath}`);
  console.log('请确保您的手机/模拟器与电脑在同一局域网，并将 localhost 替换为电脑的局域网 IP');
});
