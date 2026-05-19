if (process.env.NODE_ENV !== 'production') {
    process.loadEnvFile();
}
const express = require('express');
const cors = require('cors');
const connectDB = require("./config/db");
const router = require("./routes/todoRoutes.js");

const app = express();
connectDB().catch((err) => {
    console.error(`Error: Database connection failed: ${err.message}`);
});
app.use(cors());
app.use(express.json());
app.use("/todos", router);

app.get("/", (req, res) => {
    res.send("Hello World");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on Port: ${port}`);
});
