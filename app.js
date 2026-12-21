require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");


const app = express();

const routes = require("./routes/MenuItemRoutes");
const auth = require("./routes/UserRoutes");
const order = require("./routes/OrderRoutes");
const feedback = require("./routes/FeedbackRoutes");

const errorHandler = require("./middleware/errorMiddleware");


connectDB();


app.use(cors());
app.use(express.json());

app.use("/api/menu", routes);
app.use("/api/auth", auth);
app.use("/api/orders", order);
app.use("/api/feedback", feedback);

app.use(errorHandler);

app.listen(5000, () => {
    console.log("server running on port 5000");

});