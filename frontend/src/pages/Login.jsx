import {useState} from "react";

function Login()
{
    const[a,b]=useState("");
    const[c,d]=useState("");

    function login()
    {
        console.log(a);
        console.log(c);

        alert("Login Successful");
    }

    return(
        <>
            <h1>Login</h1>

            <input
            type="email"
            placeholder="Email"
            value={a}
            onChange={x=>b(x.target.value)}
            />

            <br/><br/>

            <input
            type="password"
            placeholder="Password"
            value={c}
            onChange={x=>d(x.target.value)}
            />

            <br/><br/>

            <button onClick={login}>
                Login
            </button>
        </>
    );
}

export default Login;