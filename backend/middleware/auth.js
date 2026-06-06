const jwt=require("jsonwebtoken");

function auth(a,b,c)
{
    const d=a.headers.authorization;

    if(!d)
    {
        return b.status(401).json(
        {
            message:"Access Denied"
        });
    }

    try
    {
        const e=d.split(" ")[1];

        const f=jwt.verify(
        e,
        process.env.JWT_SECRET
        );

        a.user=f;

        c();
    }
    catch(g)
    {
        b.status(401).json(
        {
            message:"Invalid Token"
        });
    }
}

module.exports=auth;