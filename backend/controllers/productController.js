const db=require("../config/db");

exports.getProducts=(req,res)=>
{
    db.query(
    "SELECT * FROM products",
    (a,b)=>
    {
        if(a)
        {
            return res.status(500).json(a);
        }

        res.json(b);
    });
};

exports.addProduct=(req,res)=>
{
    const{name,description,price,stock,image}=req.body;

    db.query(
    "INSERT INTO products(name,description,price,stock,image) VALUES(?,?,?,?,?)",
    [name,description,price,stock,image],
    (a)=>
    {
        if(a)
        {
            return res.status(500).json(a);
        }

        res.json(
        {
            message:"Product Added"
        });
    });
};