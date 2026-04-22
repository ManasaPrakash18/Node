const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Health check (important for AWS load balancers / ECS)
app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK" });
});

// Main route
app.get("/", (req, res) => {
    res.send(`
    <html>
      <head>
        <title>Node App</title>
        <style>
          body { font-family: Arial; background: #f4f4f4; text-align: center; }
          .card {
            margin: 100px auto;
            padding: 20px;
            width: 300px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h2>🚀 Node Docker App</h2>
          <p>Status: Running</p>
          <p>Environment: ${process.env.NODE_ENV || "dev"}</p>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});