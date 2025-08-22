// components/Banner.jsx
import Link from "next/link";

const Banner = () => {
  return (
    <div
      className="hero rounded-md min-h-[60vh] bg-base-200"
      style={{
        
        backgroundImage: "url('https://i.ibb.co.com/V0s3xBsh/pexels-secret-garden-333350-931150.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* dark overlay so text pops */}
      <div className="hero-overlay bg-black/40"></div>

      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-2xl">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Fresh Flowers, Daily Joy
          </h1>
          <p className="mb-6 opacity-90">
            Handpicked bouquets delivered with love. Explore seasonal picks and
            bestsellers for every occasion.
          </p>

          <div className="flex items-center justify-center gap-3">
            <Link href="/products" className="btn btn-primary">
              Shop Now
            </Link>
            <Link href="/about" className="btn btn-ghost">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
