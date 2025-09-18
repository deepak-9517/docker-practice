const Product = require("../model/productSchema")
const ProductCreate = async (req, res) => {
  try {
    const {name,brand,price}=req.body
    const data= await Product.create({
        name,brand,price
    })
    return res.json({
      status: 200,
      data:data
    });
  } catch (error) {
    console.log(error, "Error in Product : Controller");
    return res.json({
      status: 500,
      message: "Internal server error!!!",
    });
  }
};

module.exports = { ProductCreate };
