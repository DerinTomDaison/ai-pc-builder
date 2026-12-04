import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { handleRegister } from "../Services/authservice";
const RULES = [
  { id: "length", words: "At least 8 characters", test: (v) => v.length >= 8 },
  { id: "number", words: "A number", test: (v) => /\d/.test(v) },
  { id: "letter", words: "A letter", test: (v) => /[a-z]/i.test(v) },
];

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shown, setShown] = useState(false);

  const navigate = useNavigate();

  const allMet = RULES.every((rule) => rule.test(password));

  async function handleSubmit(e) {
    e.preventDefault();

    if (!allMet) {
      toast.error("Please meet all password requirements");
      return;
    }

    try {
      await handleRegister(name, email, password);

      toast.success("Account registered successfully!");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    }
  }

  return (
<section className="flex min-h-screen items-center justify-center bg-linear-to-b from-[#55554F] via-[#302C23] to-[#1A1A1A] px-4 py-16 text-[#EAEAEA]">

  <div className="w-full max-w-xl">

    <div className="rounded-3xl bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/30 p-6 sm:p-8 shadow-2xl shadow-black/40">

      {/* Header */}
      <div className="mb-7">

        <span className="inline-block bg-[#3A3328]/70 backdrop-blur-xl text-[#D4C16A] border border-[#B8A15A]/40 px-4 py-2 rounded-full text-xs font-bold tracking-wider">
          PC Forge
        </span>

        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-[#EAEAEA]">
          Create Your <span className="text-[#B8A15A]">Account</span>
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Get started by creating your free account.
        </p>

        <div className="w-16 h-1 bg-[#B7FF3C] rounded-full mt-5"></div>

      </div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#D4C16A]">
            Full name
          </label>

          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-11 w-full rounded-xl border border-[#B8A15A]/30 bg-[#121212]/80 px-4 text-sm text-[#EAEAEA] outline-none transition placeholder:text-gray-500 focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/10"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#D4C16A]">
            Email
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11 w-full rounded-xl border border-[#B8A15A]/30 bg-[#121212]/80 px-4 text-sm text-[#EAEAEA] outline-none transition placeholder:text-gray-500 focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/10"
          />

          <p className="mt-2 text-xs text-gray-500">
            Enter a valid email address.
          </p>
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#D4C16A]">
            Password
          </label>

          <div className="relative">
            <input
              type={shown ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-11 w-full rounded-xl border border-[#B8A15A]/30 bg-[#121212]/80 px-4 pr-12 text-sm text-[#EAEAEA] outline-none transition placeholder:text-gray-500 focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/10"
            />

            <button
              type="button"
              onClick={() => setShown(!shown)}
              aria-label={shown ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-xs font-semibold text-[#D4C16A] hover:text-[#B7FF3C] transition"
            >
              {shown ? <span>hide</span> : <span>show</span>}
            </button>
          </div>

          {/* Password Requirements */}
          <ul className="mt-4 space-y-2">
            {RULES.map((rule) => {
              const met = rule.test(password);

              return (
                <li
                  key={rule.id}
                  className={`flex items-center gap-2 text-xs ${
                    met
                      ? "text-[#B7FF3C]"
                      : "text-gray-400"
                  }`}
                >
                  <span className="font-bold">
                    {met ? "✓" : "○"}
                  </span>
                  {rule.words}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-3 h-11 w-full rounded-xl bg-[#B7FF3C] px-4 text-sm font-bold text-[#121212] shadow-lg shadow-[#B7FF3C]/10 transition duration-300 hover:bg-[#D4FF78] active:translate-y-px"
        >
          Create account
        </button>

      </form>

    </div>

    {/* Login Link */}
    <p className="mt-6 text-center text-sm text-gray-400">
      Already have an account?

      <Link
        to="/"
        className="ml-1 font-bold text-[#D4C16A] hover:text-[#B7FF3C] transition"
      >
        Sign in
      </Link>
    </p>

  </div>

</section>
  );
}

export default Register;
