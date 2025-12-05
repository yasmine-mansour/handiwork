import React, { useContext, useState } from "react";
import { MdOutlineMailOutline } from "react-icons/md";
import { RiLock2Fill } from "react-icons/ri";
import { Link, Navigate } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const { isAuthorized, setIsAuthorized } = useContext(Context);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/user/login",
        { email, password, role },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      toast.success(data.message);
      setEmail("");
      setPassword("");
      setRole("");
      setIsAuthorized(true);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  if(isAuthorized){
    return <Navigate to={'/'}/>
  }

  return (
    <>
      <section className="authPage">
        <div className="container">
          <div className="header">
            <img src="data:image/png;base64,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" alt="logo" />
            <h3>Login to your account</h3>
          </div>
          <form>
            <div className="inputTag">
              <label>Login As</label>
              <div>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="">Select Role</option>
                  <option value="Employer">Employer</option>
                  <option value="Job Seeker">Job Seeker</option>
                </select>
                <FaRegUser />
              </div>
            </div>
            <div className="inputTag">
              <label>Email Address</label>
              <div>
                <input
                  type="email"
                  placeholder="zk@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <MdOutlineMailOutline />
              </div>
            </div>
            <div className="inputTag">
              <label>Password</label>
              <div>
                <input
                  type="password"
                  placeholder="Your Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <RiLock2Fill />
              </div>
            </div>
            <button type="submit" onClick={handleLogin}>
              Login
            </button>
            <Link to={"/register"}>Register Now</Link>
          </form>
        </div>
        <div className="banner">
          <img src="/login.png" alt="login" />
        </div>
      </section>
    </>
  );
};

export default Login;
