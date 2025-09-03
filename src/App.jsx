import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Posts from "./components/Posts.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Posts />
      <Footer />
    </div>
  );
}

export default App;
