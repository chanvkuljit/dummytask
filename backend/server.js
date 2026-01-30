const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.text({ type: "*/*" }));

app.post("/upload", (req, res) => {
  const rows = req.body.trim().split("\n");
  const headers = rows[0].split(",");

  const users = rows.slice(1).map((row) => {
    const values = row.split(",");
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i];
    });
    return obj;
  });

  res.json({ users });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
