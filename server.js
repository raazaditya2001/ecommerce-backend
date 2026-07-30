const express = require('express');
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
connectDB();


const app = express();




app.use(cors(
    {
        origin:["http://localhost:5173"],
        method: ['GET', 'POST', 'PUT','DELETE'],
        allowedHeaders:['Content-Type','Authorization'],
        credentials:true,

    }
));
app.use(express.json());
app.use(express.urlencoded({ extended: true}))

app.get("/health",(req,res)=>{
    res.send("This e-commerce is working");
})

//routes handlers

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/product", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));
app.use("/api/analytics", require("./routes/analyticsRoutes"));



const port = process.env.PORT || 5000;

app.listen(port,()=>{
    console.log("server is lsitening");
})