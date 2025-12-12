import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {

    const [userData, setUserData] = useState({})
    const navigate = useNavigate()
    useEffect(() => {
        if (localStorage.getItem('login')) {
            navigate('/');
        }
    }, []);

    const handleSignup = async () => {
        let response = await fetch("http://localhost:4500/signup", {
            method: 'Post',
            body: JSON.stringify(userData),
            headers: {
                'Content-Type': 'application/json'
            },
            credentials:'include'
        })
        response = await response.json();
        if (response.success) {
            document.cookie = "token=" + response.token
            localStorage.setItem('login', userData.email)
            navigate('/')
        }
        else{
            alert("try after sometime")
        }
    }
    return (
        <div className="max-w-[400px] my-[50px] mx-auto p-[30px] rounded-[10px] bg-[#fff] shadow-lg">

            <h1 className="text-3xl text-center font-semibold">Sign Up</h1>

            <label className="font-medium block text-[#555] m-[8px]" htmlFor="">Name</label>

            <input
                onChange={(event) => setUserData({ ...userData, name: event.target.value })}
                className="border-black border-1 w-full mb-[15px] rounded-[6px] p-2 text-[12px]"
                type="text" name="name" placeholder="enter your name" />



            <label className="font-medium block text-[#555] m-[8px]" htmlFor="">Email</label>

            <input
                onChange={(event) => setUserData({ ...userData, email: event.target.value })}
                className="border-black border-1 w-full mb-[15px] rounded-[6px] p-2 text-[12px]"
                type="email" name="email" placeholder="enter your email" />

            <label className="font-medium block text-[#555] m-[8px]" htmlFor="">Password</label>

            <input
                onChange={(event) => setUserData({ ...userData, password: event.target.value })}
                className="border-black border-1 w-full mb-[15px] rounded-[6px] p-2 text-[12px]"
                type="password" name="password" placeholder="enter the password" />


            <button
                onClick={handleSignup}

                className="w-full p-2 bg-blue-500 text-[#fff] rounded-[6px] text-[16px] hover:bg-blue-800 border-2">
                Sign Up</button>

            <Link to="/login" className=" block mt-4 text-blue-600">Login</Link>

        </div>

    )
}