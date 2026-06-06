const db=require("../config/db");

exports.placeOrder=(req,res)=>
{
    const{user_id,total}=req.body;

    db.query(
    "INSERT INTO orders(user_id,total) VALUES(?,?)",
    [user_id,total],
    (a,b)=>
    {
        if(a)
        {
            return res.status(500).json(a);
        }

        res.json(
        {
            message:"Order Placed",
            orderid:b.insertId
        });
    });
};

exports.getOrders=(req,res)=>
{
    db.query(
    "SELECT * FROM orders",
    (a,b)=>
    {
        if(a)
        {
            return res.status(500).json(a);
        }

        res.json(b);
    });
};