export default function LoginPage() {
  return (
    <main className="min-h-screen bg-sky-300 pt-16 flex items-center justify-center px-6 w-full">
      <div className="flex flex-col md:flex-row w-full max-w-full">

        {/* Left quote card with gradient bg */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-tr from-yellow-400 via-orange-300 to-yellow-500 p-12 items-center justify-center">
          <blockquote
            className="text-white text-4xl italic font-semibold max-w-md text-center"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Empowering startups to turn vision into reality
          </blockquote>
        </div>

        {/* Right form card with white to blue gradient bg */}
        <div className="w-full md:w-1/2 p-12 bg-gradient-to-br from-white to-sky-200 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-8 text-yellow-400">Welcome Back</h2>
          <form className="space-y-8 text-black w-full max-w-xl mx-auto">
            <div>
              <label htmlFor="username" className="block mb-2 font-medium">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                className="w-full rounded-md bg-white border border-gray-300 px-6 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <label htmlFor="startupName" className="block mb-2 font-medium">
                Startup Name
              </label>
              <input
                type="text"
                id="startupName"
                name="startupName"
                placeholder="Enter your startup name"
                className="w-full rounded-md bg-white border border-gray-300 px-6 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2 font-medium">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                className="w-full rounded-md bg-white border border-gray-300 px-6 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 rounded-md shadow-md transition"
              >
                Login
              </button>
            </div>

            <p className="text-center text-gray-700">
              Don’t have an account?{' '}
              <a href="/register" className="text-yellow-500 hover:underline font-semibold">
                Register
              </a>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
