import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [Email,setEmail] = useState("");
  const [Password,setPassword] = useState("");
  const [Error,setError] = useState("");
  const navigate = useNavigate();

  const handlelogin=()=>{
    // LocalStorage se saved user ko check karo, agar email aur password match kare to login successful dikhao aur home page pe bhej do!!
    // const storeduserinlaptop=JSON.parse(localStorage.getItem("user"))
    const storeduser=JSON.parse(localStorage.getItem("user"))

    if(Email === "" || Password === ""){
      setError("Please Enter the email and password");
    } 
    else if(storeduser && storeduser.Email.toLowerCase()===Email.toLowerCase() && storeduser.Password===Password){
      setError("");
      alert("login successfully")
      navigate("/home")
    }
    else{
      setError("Account doesn't existed");
    }
  };
  return (
    <>
    <div className="head flex justify-center items-center mx-50 ">
      <h1 className="text-6xl font-extrabold">Login</h1>
      </div>
      <div className="login-content flex justify-center items-center m-40">
        <div className="flex flex-col gap-3">
          <input
            type="email"
            name="Email"
            placeholder="Enter the Email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 w-[45vw] border border-black-3 rounded-lg"
          />
          <input
            type="password"
            name="Password"
            placeholder="Enter the Password"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 w-[45vw] border-2 border-black rounded-lg"
          />
          <div className="button">
            <button
              className="border-2 border-black rounded-lg bg-black text-white w-[12vw] mx-56"
              onClick={handlelogin}
            >
              Login
            </button>
            {Error && (
              <p className="text-red-500 px-40 py-2 ">
                {Error} --please signup first
              </p>
            )}
            <p className="text-center">
              {" "}
              Doesn't have an Account?{" "}
              <span
                onClick={() => navigate("/Signup")}
                className="cursor-pointer text-blue-400"
              >
                Signup
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default Login;
