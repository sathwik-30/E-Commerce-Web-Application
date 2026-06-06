const express=require("express");
const router=express.Router();

const order=require("../controllers/orderController");

router.post("/",order.placeOrder);

router.get("/",order.getOrders);

module.exports=router;