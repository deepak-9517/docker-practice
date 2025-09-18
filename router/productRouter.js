const express = require("express")
const route = express.Router()
const {ProductCreate} = require("../controller/productController")


route.get("/product",ProductCreate);

module.exports=route