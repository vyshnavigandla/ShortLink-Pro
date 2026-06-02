require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();


// MIDDLEWARE
app.use(express.json());

app.use(express.static("public"));


// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// ROUTES
app.use("/", require("./routes/urlRoutes"));


// PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running successfully`);

    console.log(`Open in browser: http://localhost:${PORT}`);

});