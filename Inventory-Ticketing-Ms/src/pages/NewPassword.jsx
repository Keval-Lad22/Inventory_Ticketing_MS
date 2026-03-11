import React from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineMail } from "react-icons/md";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";

const NewPassword = () => {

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
                        
                        <h5 className="pt-2">New Password</h5>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-lock"></i>
                            </span>
                            <input type="password"
                                placeholder="Password"
                                className="form-control"
                            />
                        </div>

                        <h5 className="pt-2">Retype Password</h5>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-lock"></i>
                            </span>
                            <input type="password"
                                placeholder="Password"
                                className="form-control"
                            />
                        </div>


                        <input type="button" className=" btn btn-primary my-3" value="Reset Password"></input>
                    </div>

                    <BackButton  to="/loginPage" />



                </div>


            </div >

        </>
    )
}

export default NewPassword;