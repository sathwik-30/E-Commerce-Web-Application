const db=require("../config/db");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

exports.register=(req,res)=>
{
    const{name,email,password}=req.body;

    bcrypt.hash(password,10,(a,b)=>
    {
        db.query(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name,email,b],
        (c)=>
        {
            if(c)
            {
                return res.status(500).json(c);
            }

            res.json(
            {
                message:"User Registered"
            });
        });
    });
};

exports.login=(req,res)=>
{
    const{email,password}=req.body;

    db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    (a,b)=>
    {
        if(a||b.length===0)
        {
            return res.status(400).json(
            {
                message:"User Not Found"
            });
        }

        bcrypt.compare(
        password,
        b[0].password,
        (c,d)=>
        {
            if(!d)
            {
                return res.status(400).json(
                {
                    message:"Wrong Password"
                });
            }

            const e=jwt.sign(
            {
                id:b[0].id,
                role:b[0].role
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            });

            res.json(
            {
                token:e
            });
        });
    });
};