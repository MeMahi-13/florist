// components/Footer.jsx
import Link from "next/link";

const Footer = () => {
  return (
    <footer className=" mt-10 bg-base-300 p-10 text-white">
      <div className="flex flex-col items-center space-y-6">
        {/* About Section */}
        <div className="text-center">
          <span className="footer-title text-xl font-semibold">About Florist</span>
          <p className="mt-2 text-sm">
            Your daily blooms — handcrafted, fresh, and delivered with love.
            <br />
            Located in Dhaka, serving all your floral needs.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-center gap-10">
          <ul className="space-y-2 flex gap-6">
            <li><Link href="/" className="text-sm hover:underline">Home</Link></li>
            <li><Link href="/products" className="text-sm hover:underline">Products</Link></li>
            <li><Link href="/blog" className="text-sm hover:underline">Blog</Link></li>
            <li><Link href="/about" className="text-sm hover:underline">About Us</Link></li>
            <li><Link href="/contact" className="text-sm hover:underline">Contact</Link></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <p className="mt-6 text-xs text-center">
        © {new Date().getFullYear()} Florist. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
