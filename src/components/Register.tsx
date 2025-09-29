import React, { useState, type JSX } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  GithubAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faGithub,
  faGoogle,
} from "@fortawesome/free-brands-svg-icons";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Register = (): JSX.Element => {
  const navigate = useNavigate();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);

  // Email/Password register
  const handleRegister = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success("Account created!");
      navigate("/");
    } catch (error:any) {
      toast.error(error.message);
      console.error(error);
    }
  };

  // Google
  const handleGoogleRegister = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success("Logged in with Google!");
      navigate("/");
    } catch (error:any) {
      toast.error(error.message);
      console.error(error);
    }
  };

  // GitHub
  const handleGithubRegister = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      const provider = new GithubAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success("Logged in with GitHub!");
      navigate("/");
    } catch (error:any) {
      toast.error(error.message);
      console.error(error);
    }
  };

  // Facebook
  const handleFacebookRegister = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      const provider = new FacebookAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success("Logged in with Facebook!");
      navigate("/");
    } catch (error:any) {
      toast.error(error.message);
      console.error(error);
    }
  };

  return (
    <section className="h-full bg-neutral-200 dark:bg-neutral-700">
      <div className="container h-full p-10">
        <div className="g-6 flex h-full flex-wrap items-center justify-center text-neutral-800 dark:text-neutral-200">
          <div className="w-full">
            <div className="block rounded-lg bg-white shadow-lg dark:bg-neutral-800">
              <div className="g-0 lg:flex lg:flex-wrap">
                {/* <!-- Left column container--> */}
                <div className="px-4 md:px-0 lg:w-6/12">
                  <div className="md:mx-6 md:p-8">
                    {/* <!--Logo--> */}
                    <div className="text-center">
                      <img
                        className="mx-auto w-40 mb-3"
                        src="https://salinaka-ecommerce.web.app/images/logo-full.059e10fa5fedbfb65165e7565ed3936f.png"
                        alt="logo"
                      />
                      <h4 className="mb-12 mt-1 pb-1 text-xl font-semibold">
                        We are The Salinaka Team
                      </h4>
                    </div>

                    <form className="flex flex-col gap-2">
                      <p className="mb-4 text-sm font-bold">
                        Please Register your account
                      </p>
                      {/* <!--Username input--> */}
                      <input
                        type="email"
                        //@ts-ignore
                        label="email"
                        name="email"
                        value={email}
                        onChange={handleChangeEmail}
                        placeholder="Email"
                        className="bg-white rounded border bg-opacity-40 border-gray-300 focus:bg-transparent focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                      />

                      {/* <!--Password input--> */}
                      <input
                        type="password"
                        //@ts-ignore
                        label="Password"
                        name="password"
                        value={password}
                        onChange={handleChangePassword}
                        placeholder="Password"
                        className="bg-white rounded border bg-opacity-40 border-gray-300 focus:bg-transparent focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                      />

                      {/* <!--Submit button--> */}
                      <div className="mb-2 pb-1 pt-1 text-center">
                        <span  className="w-full">
                          <button
                            className="cursor-pointer bg-gradient-to-r from-gray-800 via-gray-700 to-black mb-3 inline-block w-full rounded px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_rgba(0,0,0,0.2)] transition duration-150 ease-in-out hover:shadow-[0_8px_9px_-4px_rgba(0,0,0,0.1),0_4px_18px_0_rgba(0,0,0,0.2)] focus:shadow-[0_8px_9px_-4px_rgba(0,0,0,0.1),0_4px_18px_0_rgba(0,0,0,0.2)] focus:outline-none focus:ring-0 active:shadow-[0_8px_9px_-4px_rgba(0,0,0,0.1),0_4px_18px_0_rgba(0,0,0,0.2)]"
                            type="button"
                            onClick={handleRegister}
                          >
                            Register
                          </button>
                        </span>

                        {/* <!--Forgot password link--> */}
                        <span className="text-sm">Or Connect with</span>
                      </div>
                      <div className="flex justify-between items-center">
                        {/* Facebook */}
                        <button
                          className="flex items-center justify-center gap-1 bg-[#1877F2] hover:bg-[#145dbf] text-white text-xs  px-3 py-3 cursor-pointer rounded-md shadow-sm transition duration-200"
                          onClick={handleFacebookRegister}
                        >
                          <FontAwesomeIcon
                            icon={faFacebookF}
                            className="text-lg"
                            type="button"
                          />
                          Continue with Facebook
                        </button>

                        {/* GitHub */}
                        <button
                          className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-900 text-white text-xs  px-3 py-3 cursor-pointer rounded-md shadow-md transition duration-200"
                          onClick={handleGithubRegister}
                        >
                          <FontAwesomeIcon
                            icon={faGithub}
                            className="text-lg"
                            type="button"
                          />
                          Continue with GitHub
                        </button>

                        {/* Google */}
                        <button
                          className="flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs  px-3 py-3 cursor-pointer rounded-md shadow-md transition duration-200"
                          onClick={handleGoogleRegister}
                        >
                          <FontAwesomeIcon
                            icon={faGoogle}
                            className="text-red-500 text-lg"
                            type="button"
                          />
                          Continue with Google
                        </button>
                      </div>
                      <hr className="text-gray-300 my-5" />
                      {/* <!--Register button--> */}
                      <div className="flex items-center justify-between pb-6">
                        <p className="mb-0 mr-2 text-sm">
                          You have an account?
                        </p>
                        <Link
                          to="/login"
                          className="light text-sm underline font-bold"
                        >
                          Login
                        </Link>
                      </div>
                    </form>
                  </div>
                </div>

                {/* <!-- Right column container with background and description--> */}
                <div className="flex items-center rounded-b-lg lg:w-6/12 lg:rounded-r-lg lg:rounded-bl-none bg-gradient-to-r from-gray-800 via-gray-700 to-black text-white">
                  <div className="px-4 py-6 text-white md:mx-6 md:p-12">
                    <h4 className="mb-6 text-xl font-semibold">
                      We are more than just a company
                    </h4>
                    <p className="text-sm">
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
