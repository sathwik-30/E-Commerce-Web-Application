function admin(a,b,c)
{
    if(a.user.role!=="admin")
    {
        return b.status(403).json(
        {
            message:"Admin Only"
        });
    }

    c();
}

module.exports=admin;