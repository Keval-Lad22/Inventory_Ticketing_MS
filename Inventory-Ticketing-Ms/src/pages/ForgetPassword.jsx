import React from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineMail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

const LoginPage = () => {

    const navigate=useNavigate();

    const SendOTP=()=>{
        navigate("/OtpPage");
    }

    return (
        <>
            <div className="container-fluid vw-100 vh-100 d-flex justify-content-center align-items-center bg-light">
                <div className="card customCard">

                    <div className="card d-flex justify-content-center p-3">
                        <div className="d-flex justify-content-center">
                            <CgProfile size={60} />
                        </div>
                        <h4 className="text-center my-2">Forget Password?</h4>
                        <p className="text-center text-muted mb-4">Enter your email to reset your password</p>
                    </div>

                    <div className="card p-3">
                        <h5>Email Address</h5>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i class="bi bi-envelope"></i>
                            </span>

                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your full name"
                            />
                        </div>


                        <input type="button" className=" btn btn-primary my-3" value="Sent OTP" onClick={SendOTP}></input>
                    </div>

                    <BackButton to="/loginPage" />

                </div>


            </div >

        </>
    )
}

export default LoginPage;