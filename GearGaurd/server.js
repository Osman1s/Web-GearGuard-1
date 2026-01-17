const express = require("express");
const cors = require("cors");

const itemRoutes = require("./routes/items");
const rentalRoutes = require("./routes/rentals");
const adminRoutes = require("./routes/admin");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/items", itemRoutes);
app.use("/rentals", rentalRoutes);
app.use("/admin", adminRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`GearGuard backend running on http://localhost:${PORT}`);
});
