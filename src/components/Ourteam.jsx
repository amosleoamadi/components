import React from "react";
import { TeamContainer, TeamMembers, TeamWrapper } from "./OurTeamStyle";
import Button from "./Button";
import Ceo from "../assets/CEO.jpg";
import Cfo from "../assets/CFO.jpg";
import Designer from "../assets/Designer.png";
import Manager from "../assets/Manager.avif";
import { GrInstagram } from "react-icons/gr";
import { FaLinkedin } from "react-icons/fa";

const Ourteam = () => {
  const data = [
    {
      id: 1,
      image: Ceo,
      name: "Daniel WhitKen",
      position: "CEO",
      text: "Daniel is the creative force behide powerful purpose-driven branding stratergies that elevate businesses",
      socials: <GrInstagram />,
      social: <FaLinkedin />,
    },
    {
      id: 2,
      image: Cfo,
      name: "Michael Kyan",
      position: "CFO",
      text: "Micheal is the creative force behide powerful purpose-driven branding stratergies that elevate businesses",
      socials: <GrInstagram />,
      social: <FaLinkedin />,
    },
    {
      id: 3,
      image: Designer,
      name: "John Doe",
      position: "UI/UX Designer",
      text: "Jonh is the creative force behide powerful purpose-driven branding stratergies that elevate businesses",
      socials: <GrInstagram />,
      social: <FaLinkedin />,
    },
    {
      id: 4,
      image: Manager,
      name: "Steven Ken",
      position: "Manager",
      text: "Steven is the creative force behide powerful purpose-driven branding stratergies that elevate businesses",
      socials: <GrInstagram />,
      social: <FaLinkedin />,
    },
  ];
  return (
    <TeamContainer>
      <TeamWrapper>
        <Button className="smart_btn" text="Our Team" />
        <h2>Meet The Creator</h2>
        <p>
          Our team seamleesly blend strategy, design, expertise and passion{" "}
          <br /> to create powerful, lasting impact
        </p>
        <TeamMembers>
          {data.map((item) => (
            <div className="container" key={item.id}>
              <div className="imageContent">
                {/* <img src={item.image} alt="" /> */}
              </div>
              <div className="textcontent">
                <h3>{item.name}</h3>
                <h5>{item.position}</h5>
                <p>{item.text}</p>
                <div className="social">
                  <p>{item.socials}</p>
                  <p>{item.social}</p>
                </div>
              </div>
            </div>
          ))}
        </TeamMembers>
      </TeamWrapper>
    </TeamContainer>
  );
};

export default Ourteam;
