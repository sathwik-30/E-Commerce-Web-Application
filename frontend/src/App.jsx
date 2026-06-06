import {BrowserRouter,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";

import ProtectedRoute from "./components/ProtectedRoute";

function App()
{
    return(
        <BrowserRouter>

            <Navbar/>

            <Routes>

                <Route
                path="/"
                element={<Home/>}
                />

                <Route
                path="/login"
                element={<Login/>}
                />

                <Route
                path="/cart"
                element={<Cart/>}
                />

                <Route
                path="/checkout"
                element={<Checkout/>}
                />

                <Route
                path="/orders"
                element={
                <ProtectedRoute>
                    <Orders/>
                </ProtectedRoute>
                }
                />

                <Route
                path="/admin"
                element={
                <ProtectedRoute>
                    <Admin/>
                </ProtectedRoute>
                }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;