import {Link} from "react-router-dom";

function Navbar()
{
    return(
        <>
            <nav>
                <Link to="/">
                    Home
                </Link>

                {" | "}

                <Link to="/login">
                    Login
                </Link>

                {" | "}

                <Link to="/cart">
                    Cart
                </Link>

                {" | "}

                <Link to="/orders">
                    Orders
                </Link>

                {" | "}

                <Link to="/admin">
                    Admin
                </Link>
            </nav>

            <hr/>
        </>
    );
}

export default Navbar;