import React from "react";
import "./Home.css";
import "../../components/TitleCards/TitleCards.css"; 
import Navbar from "../../components/Navbar/Navbar";
import TitleCards from "../../components/TitleCards/TitleCards";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Netflix Hero Banner"
        />
        <div className="hero-caption">
          <h1 className="hero-title">THE PROTECTOR</h1>
          <p>
            A young shopkeeper discovers his destiny as the Protector of
            Istanbul, tasked with killing the last of seven immortals to save
            the city.
          </p>
          <div className="hero-btns">
            <button className="btn play-btn">▶ Play</button>
            <button className="btn info-btn">ℹ More Info</button>
          </div>
        </div>

        <div className="title-cards-overlay">
          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} />
        <TitleCards title={"Only on netflix"} />
        <TitleCards title={"Upcoming"} />
      </div>

      <Footer />
    </div>
  );
};

export default Home;
