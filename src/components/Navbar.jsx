function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-5">

      <ul className="hidden md:flex gap-8 text-gray-600">
        <li>Home</li>
        <li>About</li>
        <li>Features</li>
        <li>Blog</li>
      </ul>
 <h1 className="text-2xl font-bold text-teal-500">Community</h1>
      <button className="bg-teal-500 text-white px-5 py-2">
        Register Now
      </button>
    </div>
  );
}

export default Navbar;
