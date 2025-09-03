import React, { useState, useMemo } from "react";
import post1 from "../assets/images/1.jpeg";
import post2 from "../assets/images/2.jpg";
import post3 from "../assets/images/3.jpg";
import post4 from "../assets/images/4.jpg";
import post10 from "../assets/images/10.jpg";
import post6 from "../assets/images/6.jpg";
import post7 from "../assets/images/7.jpg";
import post8 from "../assets/images/8.jpg";
import post9 from "../assets/images/9.jpg";
import post11 from "../assets/images/11.jpg";
import post12 from "../assets/images/12.jpg";

const Posts = () => {
  const [blogPosts] = useState([
    {
      id: 1,
      title: "Building Modern Web Applications with React",
      image: post1,
      description:
        "Explore the latest techniques and best practices for creating dynamic, responsive web applications using React and modern JavaScript.",
      date: "2024-08-15",
      category: "Tech",
    },
    {
      id: 2,
      title: "Hidden Gems of Japan",
      image: post2,
      description:
        "Discover breathtaking destinations off the beaten path in Japan, from serene temples to hidden scenic spots that most tourists never see.",
      date: "2024-08-10",
      category: "Travel",
    },
    {
      id: 3,
      title: "Mastering Italian Pasta Making",
      image: post3,
      description:
        "Learn the authentic techniques for creating perfect pasta from scratch, including traditional sauce pairings and regional variations.",
      date: "2024-08-05",
      category: "Food",
    },
    {
      id: 4,
      title: "The Future of Artificial Intelligence",
      image: post4,

      description:
        "An in-depth look at emerging AI technologies and their potential impact on various industries and daily life.",
      date: "2024-07-28",
      category: "Tech",
    },
    {
      id: 5,
      title: "Understanding SOLID Principles in Programming",
      image: post10,
      description:
        "Learn the five SOLID principles that help developers write clean, maintainable, and scalable object-oriented code.",
      date: "2024-07-08",
      category: "Tech",
    },
    {
      id: 6,
      title: "Trekking the Swiss Alps",
      image: post6,
      description:
        "Experience breathtaking hikes, alpine lakes, and charming mountain villages in the heart of Switzerland, perfect for adventure and nature lovers..",
      date: "2024-07-20",
      category: "Travel",
    },
    {
      id: 7,
      title: "In Jordan, a Window to a Peaceful Middle East",
      image: post7,
      description:
        "Uncover Jordan's lesser-known wonders, from tranquil desert oases to charming coastal towns, perfect for travelers seeking authentic and offbeat adventures.",
      date: "2024-06-30",
      category: "Travel",
    },
    {
      id: 8,
      title: "Street Food Adventures in Bangkok",
      image: post8,
      description:
        "Navigate Bangkok's incredible street food scene with confidence, including must-try dishes and vendor recommendations.",
      date: "2024-07-01",
      category: "Food",
    },
    {
      id: 9,
      title: "Tiramisu, Delicious Italian Treat",
      image: post9,
      description:
        "Dive into the flavors of Tiramisu, the beloved Italian dessert made with layers of coffee-soaked biscuits, smooth mascarpone cream, and a sprinkle of cocoa. A perfect dessert for any occasion.",
      date: "2024-06-20",
      category: "Food",
    },

    {
      id: 11,
      title: "Discover the Wonders of Egypt",
      image: post11,
      description:
        "Explore Egypt's iconic landmarks, from the Pyramids of Giza to the temples of Luxor and the vibrant streets of Cairo. Experience the rich history, culture, and breathtaking landscapes of this timeless destination.",
      date: "2024-05-25",
      category: "Travel",
    },
    {
      id: 12,
      title: "Farm to Table Cooking Essentials",
      image: post12,
      description:
        "How to source local ingredients and create seasonal menus that celebrate fresh, sustainable produce from your region.",
      date: "2024-07-15",
      category: "Food",
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const categories = ["All", "Tech", "Travel", "Food"];

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return blogPosts;
    return blogPosts.filter((post) => post.category === selectedCategory);
  }, [blogPosts, selectedCategory]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => setCurrentPage(page);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="max-w-6xl mx-auto px-3 py-30 ">
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-2 mb-5 rounded-full text-sm font-medium transition-colors duration-200 ${
              selectedCategory === cat
                ? "bg-[#143A78] text-[#F2F0EF] shadow-md"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg overflow-hidden"
          >
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                  {post.category}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {formatDate(post.date)}
                </div>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                {post.title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                {post.description}
              </p>
              <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline">
                Read More →
              </button>
            </div>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-6">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`p-2 rounded-lg ${
              currentPage === 1
                ? "text-gray-400 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => handlePageChange(index + 1)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                currentPage === index + 1
                  ? "bg-[#143A78] text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-lg ${
              currentPage === totalPages
                ? "text-gray-400 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      )}

      {currentPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No posts found in the "{selectedCategory}" category.
          </p>
        </div>
      )}
    </div>
  );
};

export default Posts;
