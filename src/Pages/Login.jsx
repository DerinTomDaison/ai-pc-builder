import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { handleLogin } from "../Services/authservice";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shown, setShown] = useState(false);

  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();

    try {
      await handleLogin(email, password);

      toast.success("Login successful!");

      navigate("/specgenerator");
      {
        /*change /dashborad to the page you wanted to go after login*/
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-b from-[#55554F] via-[#302C23] to-[#1A1A1A] px-4 py-16 text-[#EAEAEA]">

      <div className="w-full max-w-xl rounded-3xl bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/30 p-8 shadow-2xl shadow-black/40">

        {/* Heading */}
        <div className="mb-8 text-center">

          <span className="inline-block bg-[#3A3328]/70 backdrop-blur-xl text-[#D4C16A] border border-[#B8A15A]/40 px-4 py-2 rounded-full text-xs font-bold mb-5 tracking-wider">
            PC Forge
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#EAEAEA]">
            Welcome <span className="text-[#B8A15A]">Back</span>
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Sign in to continue to your account.
          </p>

          <div className="w-16 h-1 bg-[#B7FF3C] rounded-full mx-auto mt-5"></div>

        </div>

        {/* Login Form */}
        <form onSubmit={onSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#D4C16A]">
              Email address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[#B8A15A]/30 bg-[#121212]/80 px-4 py-3 text-sm text-[#EAEAEA] placeholder-gray-500 outline-none transition focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/10"
            />
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-sm font-semibold text-[#D4C16A]">
                Password
              </label>
            </div>

            <div className="relative">
              <input
                type={shown ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-[#B8A15A]/30 bg-[#121212]/80 px-4 py-3 pr-16 text-sm text-[#EAEAEA] placeholder-gray-500 outline-none transition focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/10"
              />

              <button
                type="button"
                onClick={() => setShown(!shown)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#D4C16A] hover:text-[#B7FF3C] transition"
              >
                {shown ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#B7FF3C] py-3 text-sm font-bold text-[#121212] shadow-lg shadow-[#B7FF3C]/10 transition hover:bg-[#D4FF78] hover:shadow-[#B7FF3C]/20"
          >
            Sign in
          </button>





    







        </form>

        {/* Register Link */}
        <p className="mt-8 text-center text-sm text-gray-400">
          Don't have an account?

          <Link
            to="/register"
            className="ml-1 font-bold text-[#D4C16A] hover:text-[#B7FF3C] transition"
          >
            Create account
          </Link>
        </p>

        {/* Terms */}
        <p className="mt-8 text-center text-xs leading-relaxed text-gray-500">
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </p>

      </div>

    </div>
  );
}

export default Login;
