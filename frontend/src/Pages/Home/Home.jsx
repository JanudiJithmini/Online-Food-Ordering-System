import React from "react";
import "./Home.css";
import Header from "../../Component/Header/Header";
import ExploreMenu from "../../Component/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../Component/FoodDisplay/FoodDisplay";
import App from "../../App";
import AppDownload from "../../Component/AppDownload/AppDownload";

const Home = () => {
  const [category, setCategory] = React.useState("All");
  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
      <AppDownload />
    </div>
  );
};

export default Home;
