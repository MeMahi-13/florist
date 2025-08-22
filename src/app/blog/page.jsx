"use client";

const posts = [
  {
    id: "post-1",
    title: "The Healing Power of Indoor Plants",
    content:
      "Indoor plants are more than just decorative elements; they offer numerous health benefits. Studies have shown that certain plants can purify the air by removing toxins, leading to a healthier indoor environment. Additionally, caring for plants can reduce stress and increase productivity. Whether you're a seasoned gardener or a beginner, adding plants like snake plants, peace lilies, or succulents can transform your home into a serene sanctuary.",
  },
  {
    id: "post-2",
    title: "Choosing the Perfect Bouquet for Every Occasion",
    content:
      "Selecting the right bouquet can convey your sentiments more effectively than words alone. For birthdays, vibrant and cheerful flowers like sunflowers or daisies are perfect. Anniversaries call for romantic blooms such as roses or tulips. Weddings often feature elegant arrangements of lilies or orchids. Understanding the symbolism behind different flowers can also add a personal touch to your gift.",
  },
  {
    id: "post-3",
    title: "The Ultimate Guide to Flower Care",
    content:
      "To keep your flowers fresh longer, trim the stems at an angle before placing them in water. Change the water daily and remove any wilted petals to prevent bacteria growth. Keep your flowers in a cool place away from direct sunlight and drafts. For arrangements with floral foam, ensure the foam remains moist. Following these steps will help your flowers bloom beautifully for days.",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-center mb-8 border-b pb-2">
        Our Blog
      </h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow p-6 flex flex-col justify-between"
          >
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
              {post.title}
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
              {post.content}
            </p>
            <button className="mt-auto text-blue-600 dark:text-blue-400 hover:underline self-start">
              Read More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
