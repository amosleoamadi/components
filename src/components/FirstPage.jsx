import React from "react";
import {
  FirstContainer,
  FirstContainerWriteUp,
  WriteupWrapper,
} from "./FirstPageStyle";
import Header from "./Header";
import Button from "./Button";
import { LuCircleArrowRight } from "react-icons/lu";
import LeftImage from "../assets/imageleft.gif";

const FirstPage = () => {
  return (
    <FirstContainer>
      <Header />
      <FirstContainerWriteUp>
        <WriteupWrapper>
          <div className="writeup">
            <Button className="smart_btn" text="Smart Marketing" />
            <h1>Fuel Your Growth With Bold Marketing</h1>
            <p>
              Unlock performance with data-driven campaigns creative <br />{" "}
              storytelling and impactful branding
            </p>
            <Button
              className="start_btn"
              text="Get Started Free"
              icon={<LuCircleArrowRight />}
            />
          </div>
          <div className="Image_container">
            <img src={LeftImage} alt="" />
          </div>
        </WriteupWrapper>
      </FirstContainerWriteUp>
    </FirstContainer>
  );
};

export default FirstPage;
