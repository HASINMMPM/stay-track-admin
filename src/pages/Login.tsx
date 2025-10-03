import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/userSlice";
import type { LoginInput } from "../types/auth.types";
import type { RootState } from "../store/store";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { userLoading, userError,usersData } = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>();
  const onSubmit: SubmitHandler<LoginInput> = (data) => {
    dispatch(loginUser(data) as any);

  };
 useEffect(() => {
  if(usersData){
    navigate("/");
    console.log("usersData", usersData);
  }
 }, [usersData]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center gap-3 p-3 rounded-lg w-full max-w-md mx-auto mt-10 bg-tertiary-50 px-5 text-primary-500 dark:text-primary-100 dark:bg-primary-100/10 transition-colors"
    >
      <h1 className="text-2xl font-bold text-center text-primary-500 dark:text-primary-100">
        Login
      </h1>
      {/* {userError && <p className="text-red-500">{userError}</p>} */}
     
      {/* Email */}
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
          className="w-full p-2 rounded-md border border-gray-300 outline-none"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </div>

      {/* Password with toggle */}
      <div className="flex flex-col gap-2 w-full relative">
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            className="w-full p-2 rounded-md border border-gray-300 outline-none pr-16"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-primary-500 dark:text-primary-100 hover:underline"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}
      </div>

     
      {userLoading ? <p className="w-full p-2 rounded-md bg-primary-500 text-white text-center">Loading...</p>:(
         <input
         type="submit"
         className="w-full p-2 rounded-md bg-primary-500 text-white hover:bg-primary-600 transition-colors duration-300 cursor-pointer"
       />
      )}
      {userError && <p className="text-red-500">{userError}</p>}
    </form>
  );
}
