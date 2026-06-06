import {Navigate} from "react-router-dom";

function ProtectedRoute({children})
{
    const a=localStorage.getItem("token");

    if(!a)
    {
        return(
            <Navigate
            to="/login"
            />
        );
    }

    return children;
}

export default ProtectedRoute;