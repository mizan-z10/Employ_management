import React from "react";
import { useForm } from "react-hook-form";

const Login = () => {
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  }); 

   const handleFromSubmit = (data) => {
    console.log("Form Data:", data);
    reset();
   }
  return (
    <>
      {/* Outer full-screen centered wrapper */}
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-yellow-50 via-yellow-100 to-white">
        {/* Glass Card */}
        <div
          className="w-80 rounded-3xl p-8 border border-yellow-300/50"
          style={{
            background: "rgba(255,255,255,0.35)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow:
              "0 8px 40px rgba(255,200,0,0.18), 0 2px 12px rgba(255,220,80,0.12)",
            animation: "fadeSlideIn 0.55s cubic-bezier(.22,.68,0,1.2) both",
          }}
        >
          {/* Avatar Icon */}
          <div className="flex flex-col items-center mb-6">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mb-3"
              style={{
                background: "linear-gradient(135deg, #ffe033, #ffc300)",
                boxShadow: "0 4px 16px rgba(255,195,0,0.4)",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" fill="#3a2800" />
                <path
                  d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
                  stroke="#3a2800"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h2 className="text-xl font-medium text-yellow-950">
              Welcome back
            </h2>
            <p className="text-sm text-yellow-800/60 mt-0.5">
              Sign in to your account
            </p>
          </div>
            <form
             onSubmit={handleSubmit(handleFromSubmit)}>
          {/* Email Input */}
          <input
           {...register("email", { required: "Email is required" })}
            type="email"
            placeholder="Email address"
            className="w-full px-4 py-3 rounded-xl text-sm mb-3 outline-none transition-all duration-200 placeholder-yellow-900/40 text-yellow-950"
            style={{
              background: "rgba(255,255,255,0.22)",
              border: "1.5px solid rgba(255,220,50,0.45)",
              backdropFilter: "blur(4px)",
            }}
            onFocus={(e) => {
              e.target.style.border = "1.5px solid rgba(255,200,0,0.9)";
              e.target.style.background = "rgba(255,255,255,0.35)";
            }}
            onBlur={(e) => {
              e.target.style.border = "1.5px solid rgba(255,220,50,0.45)";
              e.target.style.background = "rgba(255,255,255,0.22)";
            }}
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
          {/* Password Input */}
          <input
            {...register("password", { required: "Password is required" })}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 placeholder-yellow-900/40 text-yellow-950"
            style={{
              background: "rgba(255,255,255,0.22)",
              border: "1.5px solid rgba(255,220,50,0.45)",
              backdropFilter: "blur(4px)",
            }}
            onFocus={(e) => {
              e.target.style.border = "1.5px solid rgba(255,200,0,0.9)";
              e.target.style.background = "rgba(255,255,255,0.35)";
            }}
            onBlur={(e) => {
              e.target.style.border = "1.5px solid rgba(255,220,50,0.45)";
              e.target.style.background = "rgba(255,255,255,0.22)";
            }}
          />
          {errors.password && <p className="text-red-500 text-xs">{errors.password.message}</p>}

          {/* Forgot Password */}
          <div className="flex justify-end mt-1.5 mb-5">
            <span className="text-xs text-yellow-700/70 cursor-pointer hover:text-yellow-600 transition-colors">
              Forgot password?
            </span>
          </div>

          {/* Sign In Button with Ripple */}
          <button
            onClick={(e) => {
              type = "submit";
              const btn = e.currentTarget;
              const circle = document.createElement("span");
              const rect = btn.getBoundingClientRect();
              const size = 80;
              circle.style.cssText = `
            position:absolute; border-radius:50%;
            width:${size}px; height:${size}px;
            left:${e.clientX - rect.left - size / 2}px;
            top:${e.clientY - rect.top - size / 2}px;
            background:rgba(255,255,255,0.5);
            transform:scale(0); pointer-events:none;
            animation: ripple 0.55s ease-out forwards;
          `;
              btn.appendChild(circle);
              setTimeout(() => circle.remove(), 600);
            }}
            className="relative overflow-hidden w-full py-3 rounded-xl text-sm font-medium text-yellow-950 transition-all duration-150 hover:-translate-y-0.5 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #ffe033 0%, #ffc300 100%)",
              boxShadow: "0 4px 18px rgba(255,195,0,0.4)",
            }}
          >
            Sign In
          </button>
            </form>
          {/* Sign Up Link */}
          <p className="mt-5 text-center text-sm text-yellow-900/55">
            Don't have an account?{" "}
            <span
              className="text-yellow-700 font-medium cursor-pointer hover:text-yellow-600 transition-colors"
              onClick={() => setToggle((prev) => !prev)}
            >
              Sign up
            </span>
          </p>
        </div>

        {/* Keyframe styles */}
        <style>{`
      @keyframes fadeSlideIn {
        from { opacity: 0; transform: translateY(28px) scale(0.96); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes ripple {
        0%   { transform: scale(0); opacity: 0.6; }
        100% { transform: scale(3.5); opacity: 0; }
      }
    `}</style>
      </div>
    </>
  );
};

export default Login;
