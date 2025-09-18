const mongoose = require("mongoose")

const productschema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    brand:{
        type:String,
        require:true
    },
    price:{
        type:Number,
        require:true
    }
},{ timestamps:true })

const product = mongoose.model("product",productschema)

module.exports =product