function ProductCard({a,b})
{
    return(
        <>
            <div
            style={
            {
                border:"1px solid black",
                margin:"10px",
                padding:"10px"
            }}
            >
                <h3>{a.name}</h3>

                <p>
                    ₹{a.price}
                </p>

                <button
                onClick={()=>b(a)}
                >
                    Add To Cart
                </button>
            </div>
        </>
    );
}

export default ProductCard;