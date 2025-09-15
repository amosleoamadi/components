import React from "react";
import { Scondwrapper, SecondContainer } from "./SeconPageStyle";
import pic from "../assets/abstract-digital-hacker-cyber-security-600nw-2433777293.webp";
import { SiSalla } from "react-icons/si";
import Button from "./Button";
import { LuCircleArrowRight } from "react-icons/lu";

const SecondPage = () => {
  return (
    <SecondContainer>
      <Scondwrapper>
        <div className="image_holder">
          <div className="image_contente">
            <img src={pic} alt="" />
          </div>
          <div className="sidetext_bar">
            <Button className="sales_btn" icon={<SiSalla />} />
            <h4>Sales</h4>
            <p>35,500</p>
          </div>
        </div>
        <div className="text_holder">
          <Button className="smart_btn" text="Creative Growth" />
          <h1>Marketing That Moves Brand Forward</h1>
          <p>
            Unlock performance with data-driven campaigns creative <br />{" "}
            storytelling and impactful branding
          </p>
          <Button
            className="start_btn"
            text="Read More"
            icon={<LuCircleArrowRight />}
          />
        </div>
      </Scondwrapper>
    </SecondContainer>
  );
};

export default SecondPage;
