export default function () {
  return (
    <>
      <div className="h-screen bg-[#df3488] overflow-hidden flex justify-center items-center bg-radial-[at_25%_25%] bg-linear-65 from-purple-500 to-pink-500">
        {/* Login Box */}
        <div
          className=" w-[75%] sm:w-[40%] h-[70%]  text-center rounded-2xl
                      bg-white/40 shadow-2xl "
        >
          {/* Login Header */}
          <h1 className="text-2xl sm:text-3xl font-sans font-bold mt-6 text-[#2d3142] ">
            Welcome back
          </h1>
          <h1 className=" mt-2 text-[#2d3142]/50">Please Enter your details</h1>

          {/* Input field */}
          <form>
            {/* Email / Username input */}
            <div className=" mt-5 mx-[10%] ">
              <h1 className="text-left font-bold text-[#2d3142] mb-2">
                Email or Username
              </h1>
              <input
                type="text"
                className=" bg-white/50 w-full h-12 rounded-[10px] border-none outline-0 text-[20] pl-2"
              />
            </div>

            {/* password input*/}
            <div className=" mt-5 mx-[10%] ">
              <h1 className="text-left font-bold text-[#2d3142] mb-2">
                Password
              </h1>
              <input
                type="password"
                className=" bg-white/50 w-full h-12 rounded-[10px] border-none outline-0 text-[20] pl-2"
              />
              <h1 className="mt-2 text-right">
                <a href="forgot_password" className="text-[#df3488] ">
                  forgot password?
                </a>
              </h1>

              {/* Login button */}
              <button className="bg-[#df3488]/80 w-full h-12 rounded-[10px] mt-10 text-amber-50/80 font-bold cursor-pointer">
                Sign in
              </button>
            </div>
          </form>
          <h1 className="mt-[10%] ">
            Haven't got an account?{" "}
            <a href="signup" className="text-[#df3488]">
              Sign up
            </a>
          </h1>
        </div>
      </div>
    </>
  );
}
