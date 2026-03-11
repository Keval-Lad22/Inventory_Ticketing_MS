import React from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineMail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

const OtpPage = () => {
    const navigate=useNavigate();

    const NewPassword=()=>{
        navigate("/NewPassword");
    };

    return (
        <>
            <div className="container-fluid vw-100 vh-100 d-flex justify-content-center align-items-center bg-light">
                <div className="card customCard">

                    <div className="card d-flex justify-content-center p-3">
                        <div className="d-flex justify-content-center">
                            <CgProfile size={60} />
                        </div>
                        <h4 className="text-center my-2">Email verification Code</h4>
                        <p className="text-center text-muted mb-4">We've sent a code at user@mail.com</p>
                    </div>

                    <div className="card p-3">
                        
                        <div className="input-group mb-3">
                            
                        {/* make four box to enter otp */}

                        </div>


                        <input type="button" className=" btn btn-primary my-3" value="Submit Code" onClick={NewPassword}></input>
                    </div>

                    <div className="d-flex flex-column justify-content-center align-items-center pt-3">
                        <p>Experiencing issues receiving the code?</p>
                        <p style={{cursor:"pointer"}}>Resend</p>
                    </div>

                    <BackButton to="/ForgetPassword" />

                </div>


            </div >

        </>
    )
}

export default OtpPage;