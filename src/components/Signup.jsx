import React from "react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
const Signup = () => {
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [Error, setError] = useState("");
  const navigate = useNavigate();

  const handlesignup = () => {
    if(firstname === "" || lastname === "" || Email === "" || Password === "") {
      setError("please fill the required inputs");
    }
    else{
      const userdata={firstname, lastname, Email:Email.toLowerCase(),Password};
      localStorage.setItem("user",JSON.stringify(userdata))
      setError("Successfully Signup");
      //navigate automatically hojaega jab signup complete hojaega!!
      setTimeout(()=>navigate('/login'),1000)
    }
  };
  return (
    <>
    <div className="head flex justify-center items-center mx-50 ">
      <h1 className="text-6xl font-extrabold">Signup</h1>
      </div>
      <div className="login-content flex justify-center items-center m-40">
        <div className="flex flex-col gap-3">
          <input
            type="text"
            name="firstname"
            placeholder="Enter the first name"
            value={firstname}
            onChange={(e) => setfirstname(e.target.value)}
            className="p-2 w-[45vw] border-2 border-black rounded-lg"
          />
          <input
            type="text"
            name="lastname"
            placeholder="Enter the last name"
            value={lastname}
            onChange={(e) => setlastname(e.target.value)}
            className="p-2 w-[45vw] border-2 border-black rounded-lg"
          />
          <input
            type="email"
            name="Email"
            placeholder="Enter the Email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 w-[45vw] border-2 border-black rounded-lg"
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
              onClick={handlesignup}
            >
              Signup
            </button>
            {Error && (<p className="text-center text-blue-500 py-3">{Error}</p>)}
          </div>
            <span onClick={()=>navigate('/Login')} className="block text-center mx-auto text-blue-400 cursor-pointer hover:text-blue-800">
              Go back to Loginup
            </span>
        </div>
      </div>
    </>
  );
};
export default Signup;  
