export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-sky-300 pt-20 flex items-center justify-center">
      <div className="flex w-full h-[90vh]">
        {/* Left quote card */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-tr from-yellow-400 via-orange-300 to-yellow-500 p-16 items-center justify-center">
          <blockquote
            className="text-white text-5xl italic font-semibold max-w-lg text-center"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Empowering startups to turn vision into reality
          </blockquote>
        </div>

        {/* Right form card */}
        <div className="w-full md:w-1/2 p-16 bg-gradient-to-br from-white to-sky-200 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-8 text-yellow-400">Create Your Account</h2>
          <form className="space-y-6 text-black max-w-md w-full">
            {/* Input fields */}
            <div>
              <label htmlFor="username" className="block mb-1 font-medium">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                className="w-full rounded-md bg-white border border-gray-300 px-4 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <label htmlFor="startupName" className="block mb-1 font-medium">
                Startup Name
              </label>
              <input
                type="text"
                id="startupName"
                name="startupName"
                placeholder="Enter your startup name"
                className="w-full rounded-md bg-white border border-gray-300 px-4 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-1 font-medium">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter a strong password"
                className="w-full rounded-md bg-white border border-gray-300 px-4 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <label htmlFor="location" className="block mb-1 font-medium">
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                placeholder="Enter your location"
                className="w-full rounded-md bg-white border border-gray-300 px-4 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <label htmlFor="startupField" className="block mb-1 font-medium">
                Startup Field
              </label>
              <input
                type="text"
                id="startupField"
                name="startupField"
                placeholder="Enter your startup's industry/field"
                className="w-full rounded-md bg-white border border-gray-300 px-4 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                required
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 rounded-md shadow-md transition"
              >
                Register
              </button>
            </div>

            <p className="text-center text-gray-700">
              Already have an account?{' '}
              <a href="/login" className="text-yellow-500 hover:underline font-semibold">
                Login
              </a>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
