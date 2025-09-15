import React from "react";
import styled from "styled-components";
import FirstPage from "../components/FirstPage";
import SecondPage from "../components/SecondPage";
import Article from "../components/Article";
import Ourteam from "../components/Ourteam";
import Services from "../components/Services";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <HomeContainer>
      <FirstPage />
      <SecondPage />
      <Article />
      <Ourteam />
      <Services />
      <Pricing />
      <Footer />
    </HomeContainer>
  );
};

export default Home;
const HomeContainer = styled.div`
  width: 100%;
  height: max-content;
`;
