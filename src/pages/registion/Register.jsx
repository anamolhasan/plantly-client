import React, { useContext, useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaGithub,
  FaGoogle,
  FaTwitter,
} from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthContext";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { createUser, signInGoogle, setUser, updateUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const { email, password, ...restFormData } = Object.fromEntries(formData.entries());

     // Password validation
    const errors = [];
    if (!/[A-Z]/.test(password)) {
      errors.push("পাসওয়ার্ডে অন্তত একটি বড় হাতের অক্ষর থাকতে হবে।");
     
    }
    if (!/[a-z]/.test(password)) {
      errors.push("পাসওয়ার্ডে অন্তত একটি ছোট হাতের অক্ষর থাকতে হবে।");
    
    }
    if (password.length < 6) {
      errors.push("পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।");
   
    }
  
    if (errors.length > 0) {
      errors.forEach(err => toast.error(err));
      return; // validation fail হলে নিচে আর যাবে না
    }

    createUser(email, password)
      .then((result) => {
        const newUser = result.user;
        updateUser({
          displayName: restFormData?.name || "",
          photoURL: restFormData?.photo || "",
        })
          .then(() => {
            setUser({
              ...newUser,
              displayName: restFormData?.name || "",
              photoURL: restFormData?.photo || "",
            });
            navigate(from, { replace: true });
          })
          .catch((error) => {
            console.log(error.message);
            setUser(newUser);
          });

        const userProfile = {
          email,
          name: restFormData?.name || "",
          photoURL: restFormData?.photo || "",
          creationTime: result.user?.metadata?.creationTime,
          lastSignInTime: result.user?.metadata?.lastSignInTime,
        };

        fetch("https://plantly-server-ten.vercel.app/users", {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(userProfile),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.insertedId) {
              Swal.fire({
                position: "center",
                icon: "success",
                title: "Your account is created",
                showConfirmButton: false,
                timer: 1500,
              });
            }
          });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
        });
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
    <div className="w-full max-w-lg mx-auto my-10 p-8 space-y-5 rounded-xl bg-white text-gray-800 dark:bg-gray-700 dark:text-gray-100 shadow-md">
      <h1 className="text-2xl font-bold text-center">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1 text-sm">
          <label htmlFor="name" className="block">Full name</label>
          <input
            type="text"
            name="name"
            id="name"
            required
            placeholder="Enter your full name"
            className="w-full px-4 py-3 rounded-md border dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100"
          />
        </div>
        <div className="space-y-1 text-sm">
          <label htmlFor="photo" className="block">Photo URL</label>
          <input
            type="url"
            name="photo"
            id="photo"
            required
            placeholder="Photo URL"
            className="w-full px-4 py-3 rounded-md border dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100"
          />
        </div>
        <div className="space-y-1 text-sm">
          <label htmlFor="email" className="block">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            required
            placeholder="Email"
            className="w-full px-4 py-3 rounded-md border dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100"
          />
        </div>
        <div className="space-y-1 text-sm">
          <label htmlFor="password" className="block">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              required
              placeholder="Password"
              className="w-full px-4 py-3 rounded-md border dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-3 right-3 text-xl text-gray-600 dark:text-gray-300"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>
        <button
          type="submit"
          className="block w-full p-3 rounded-md text-white bg-violet-600 hover:bg-violet-700 transition"
        >
          Register
        </button>
      </form>

      <div className="flex items-center pt-4 space-x-2">
        <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
        <p className="text-sm">Or Register with</p>
        <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
      </div>

      <div className="flex justify-center gap-4 pt-2 text-xl">
        <button  onClick={handleGoogleLogin} aria-label="Google login" className="p-2 hover:text-violet-600">
          <FaGoogle />
        </button>
        <button aria-label="Twitter login" className="p-2 hover:text-violet-600">
          <FaTwitter />
        </button>
        <button aria-label="GitHub login" className="p-2 hover:text-violet-600">
          <FaGithub />
        </button>
      </div>

      <p className="text-sm text-center mt-4">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold underline dark:text-white">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
