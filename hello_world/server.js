const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hello AI Coding</title>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      font-family: system-ui, sans-serif;
      background: #0d1117;
      color: #58a6ff;
      font-size: 2rem;
    }
  </style>
</head>
<body>
  hello ai coding
</body>
</html>
  `);
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
