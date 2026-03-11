import React from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineMail } from "react-icons/md";
import { Link } from "react-router-dom";

const LoginPage = () => {

    return (
        <>
            <div className="container-fluid vw-100 vh-100 d-flex justify-content-center align-items-center bg-light">
                <div className="card customCard">

                    <div className="card d-flex justify-content-center p-3">
                        <div className="d-flex justify-content-center">
                            <CgProfile size={60} />
                        </div>
                        <h4 className="text-center my-2">Login to your account</h4>
                        <p className="text-center text-muted mb-4">Enter Your details to login</p>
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



                        <h5 className="pt-2">Password</h5>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-lock"></i>
                            </span>
                            <input type="password"
                                placeholder="Password"
                                className="form-control"
                            />
                        </div>

                        <div className="d-flex justify-content-between">
                            <div class="form-check form-check-inline">
                                <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1" />
                                <label class="form-check-label" for="inlineCheckbox1">Keep me logged in</label>
                            </div>

                            <div>
                                <Link to="/ForgetPassword">Forgot Password?</Link>
                            </div>

                        </div>





                        <input type="button" className=" btn btn-primary my-3" value="Login"></input>
                    </div>

                </div>


            </div >

        </>
    )
}

export default LoginPage;