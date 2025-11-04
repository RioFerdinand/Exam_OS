const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.get('/', (req, res) => {
  res.send('Its Exam, so lets Plus Ultra!!. please akses /ultra for your status');
});

app.get('/ultra', (req, res) => {
    const status = {
        uptime: process.uptime(),
        message: 'OK',
        timestamp: new Date()
    };
    res.status(200).json(status);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});