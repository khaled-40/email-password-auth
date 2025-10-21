import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../firebase.init';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router';

const LogIn = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false)

    const handleEyeButton = (e) => {
        e.preventDefault();
        setShowPassword(!showPassword)

    }


    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const terms = e.target.terms.checked;
        console.log(terms)

        // const passwordRegex = /^.{6,}$/;

        // if (!passwordRegex.test(password)) {
        //     setError('Password must be at least 6 characters long.');
        //     setSuccess(false)
        //     return;
        // }

        // const hasUpperAndLower = /^(?=.*[a-z])(?=.*[A-Z]).+$/;

        // if (!hasUpperAndLower.test(password)) {
        //     setError('Password must contain both uppercase and lowercase letters.');
        //     return;
        // }

        // const specialCharRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

        // if (!specialCharRegex.test(password)) {
        //     setError('Password must contain at least one special character.');
        //     return;
        // }


        // if (!terms) {
        //     setError('Please agree to our terms and then proceed');
        //     return;
        // }

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user)
                setError(false)
                setSuccess(true);
                e.target.reset();

                sendEmailVerification(result.user)
                .then(() => {
                    alert('Please Verify The Email')
                })
            })
            .catch(error => {
                // console.log(error.code)
                setSuccess(false)
                setError(error.message)
            })
        // console.log(email, password)
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Register now!</h1>

                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" className="input" name='email' placeholder="Email" />
                                <label className="label">Password</label>
                                <div className='relative'>
                                    <input type={showPassword ? 'text' : 'password'} className="input" name='password' placeholder="Password" />
                                    <button onClick={handleEyeButton} className="btn btn-xs absolute top-2 right-5">
                                        {
                                            showPassword ? <FaEyeSlash /> : <FaEye />
                                        }
                                    </button>
                                </div>
                                <div>
                                    <label class="label">
                                        <input type="checkbox" class="checkbox" name='terms' />
                                        Accept Our terms and condition
                                    </label>
                                </div>
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4">Register</button>
                            </fieldset>
                        </form>
                        {
                            error && <p className='text-red-500'>{error}</p>
                        }
                        {
                            success && <p className='text-green-500'>!Account Created Successfully</p>
                        }
                        <p>Already have an account? Please <Link className='text-blue-500 underline' to={'/login2'}>Log In</Link> </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogIn;