const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Register API
app.post('/register', (req, res) => {
  console.log(req.body);

  res.json({
    message: "User registered successfully",
    data: req.body
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});