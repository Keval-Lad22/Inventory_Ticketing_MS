import React from "react";
import { CgProfile } from "react-icons/cg";
import { Link } from "react-router-dom";

const SignupPage = () => {

    return (
        <>
            <div className="container-fluid vw-100 vh-100 d-flex justify-content-center align-items-center bg-light">
                <div className="card customCard">

                    <div className="card d-flex justify-content-center p-3">
                        <div className="d-flex justify-content-center">
                            <CgProfile size={60} />
                        </div>
                        <h4 className="text-center mb-2">Create a new account</h4>
                        <p className="text-center text-muted mb-4">Enter Your details to signup</p>
                    </div>

                    <div className="card p-3">
                        <h5>Full Name</h5>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-person"></i>
                            </span>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your full name"
                            />
                        </div>



                        <h5 className="pt-2">Department</h5>
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-building"></i>
                            </span>
                            <input type="text" placeholder="Enter your Department" className="form-control" />
                        </div>

                        <h5 className="pt-2">Role</h5>
                        <div className="pb-3 d-flex justify-content-between">
                            
                            <Link
                                to="/employee"
                                className="btn btn-outline-secondary roleButton">
                                Employee
                            </Link>

                            <input
                                type="button"
                                value="Support engineer"
                                className="btn btn-outline-secondary roleButton"
                            />
                        </div>


                        <input type="button" className=" btn btn-primary my-3" value="Next"></input>
                    </div>

                    <div className="pt-2">
                        <p className="text-center">Already have an account?<span className="ps-1"><Link to="/loginPage">Login</Link></span></p>
                    </div>

                </div>


            </div >

        </>
    )
}

export default SignupPage;