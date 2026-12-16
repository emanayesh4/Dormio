const express = require("express");
const cors = require("cors");
require("dotenv").config();

const propertyRoutes = require("./routes/propertyRoutes");
const userRoutes = require("./routes/userRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const roommateRoutes = require("./routes/roommateRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", propertyRoutes);
app.use("/", userRoutes);
app.use("/", bookingRoutes);
app.use("/", enquiryRoutes);
app.use("/", roommateRoutes);

app.get("/", (req, res) => {
    res.send("Dormio backend is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})