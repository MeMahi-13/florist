// components/Navbar.jsx
import Link from 'next/link';

const Navbar = () => {
  return (
    <div className="px-5 navbar bg-base-300  shadow-sm">
      {/* Mobile menu + Brand */}
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>
        <Link className='font-mono font-semibold text-fuchsia-400 text-2xl' href="/">Florist</Link>
      </div>

      {/* Horizontal menu on larger screens */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/products">Products</Link></li>
          <li><Link href="/blog">Blog</Link></li>
        </ul>
      </div>

      {/* Login and Register Buttons */}
      <div className="navbar-end">
        <Link href="/login">
          <button className="btn hover:underline  mr-2">Login</button>
        </Link>
        <Link href="/register">
          <button className="btn hover:underline ">Register</button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
