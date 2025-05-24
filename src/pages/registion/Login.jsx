import React, { useContext, useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaGithub,
  FaGoogle,
  FaTwitter,
} from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router"; // ✅ useRouter-dom use korte hobe
import { AuthContext } from "../../provider/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { signinUser,signInGoogle } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || '/';

  const handleSingIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signinUser(email, password)
      .then((result) => {
        toast.success("লগইন সফল হয়েছে!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
         toast.error("লগইন ব্যর্থ", error);
        // toast.error("লগইন ব্যর্থ! তথ্য যাচাই করুন।");
      });
  };

  const handleGoogleLogin = () => {
    signInGoogle()
      .then((result) => {
         toast.success("Google রেজিস্ট্রেশন সফল হয়েছে!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error("Google login failed", error);
      });
  };

  return (
    <div className="w-full max-w-lg mx-auto my-10 p-8 space-y-5 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 shadow-lg">
      <h1 className="text-3xl font-bold text-center">Login</h1>

      <form onSubmit={handleSingIn} className="space-y-6">
        <div className="space-y-1 text-sm">
          <label htmlFor="email" className="block font-medium">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div className="space-y-1 text-sm">
          <label htmlFor="password" className="block font-medium">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <button
              type="button"
              className="absolute top-3 right-3 text-xl text-gray-600 dark:text-gray-300"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <div className="flex justify-end text-xs mt-1">
            <a href="#" className="dark:text-white hover:underline">
              Forgot Password?
            </a>
          </div>
        </div>

        <button
          type="submit"
          className="block w-full p-3 text-center rounded-md bg-violet-600 hover:bg-violet-700 text-white font-semibold transition"
        >
          Sign in
        </button>
      </form>

      <div className="flex items-center pt-4 space-x-2">
        <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
        <p className="text-sm">or continue with</p>
        <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
      </div>

      <div className="flex justify-center space-x-4">
        <button  onClick={handleGoogleLogin} aria-label="Log in with Google" className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition">
          <FaGoogle />
        </button>
        <button aria-label="Log in with Twitter" className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition">
          <FaTwitter />
        </button>
        <button aria-label="Log in with GitHub" className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition">
          <FaGithub />
        </button>
      </div>

      <p className="text-xs text-center mt-4">
        Don't have an account?{" "}
        <Link to="/register" className="underline dark:text-white font-semibold">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default Login;
