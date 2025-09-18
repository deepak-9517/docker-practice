require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const connectDb = require("./connect_db");
const productRouter = require("./router/productRouter");

app.use(express.json());

// app.use('/api',productRouter)

app.get("/testing", (req, res) => {
  return res.json({
    status: true,
    message: "APi is working",
  });
});
app.get("/user-detail", (req, res) => {
  return res.json({
    status: true,
    data:[
      {
        id:1,
        name:"jack",
        designation:"backend developer"
      },
      {
        id:2,
        name:"mack",
        designation:"SEO"
      },
      {
        id:3,
        name:"ram",
        designation:"DevOps"
      },
      {
        id:4,
        name:"dev",
        designation:"DevOps"
      },
    ],
  });
});

// connectDb().then(() => {
app.listen(4000, () => {
  console.log("server connected port :", process.env.PORT);
});
// });
