import React from "react";
import {
  FooterAbout,
  FooterContainer,
  Footerending,
  FooterTrileoDetails,
  FooterWrapper,
} from "./FooterStyle";
import Button from "./Button";
import footerImage from "../assets/eyes.webp";
import Logo from "../assets/Logo.jpg";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <FooterContainer>
      <FooterWrapper>
        <FooterAbout>
          <div className="holder_text">
            <Button className="smart_btn" text="Demo" />
            <h1>Request a Demo</h1>
            <div className="email_input">
              <input type="email" placeholder="Enter your email" />
              <Button className="start_btn" text="Get started" />
            </div>
          </div>
          <div className="holder_image">
            <img src={footerImage} alt="" />
          </div>
        </FooterAbout>
        <FooterTrileoDetails>
          <div className="trileoApp">
            <div className="logoPart">
              <div className="headLogo">
                <img src={Logo} alt="" />
              </div>
              <h3>Triloe</h3>
            </div>
            <p>
              Ulock performance with data-driven campaigns <br /> creative
              storytelling, and impactive branding
            </p>
            <div className="icons">
              <Facebook />
              <Instagram />
              <Twitter />
              <Linkedin />
            </div>
          </div>
          <div className="footerList">
            <div className="unoderlist">
              <h3>Explore</h3>
              <ul>
                <li>What we offer</li>
                <li>Case studies</li>
                <li>Blog & Insight</li>
                <li>Resourses</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div className="unoderlist">
              <h3>Company</h3>
              <ul>
                <li>Home</li>
                <li>About</li>
                <li>Service</li>
                <li>Testimonials</li>
                <li>Pricing</li>
                <li>Career</li>
              </ul>
            </div>
            <div className="unoderlist">
              <h3>Legal link</h3>
              <ul>
                <li>Private Policy</li>
                <li>Cookie Policy</li>
                <li>Discliamer</li>
                <li>Copywrite</li>
              </ul>
            </div>
          </div>
        </FooterTrileoDetails>
        <Footerending>
          <p>@Trileo inc. All Rights Resevered</p>
        </Footerending>
      </FooterWrapper>
    </FooterContainer>
  );
};

export default Footer;
