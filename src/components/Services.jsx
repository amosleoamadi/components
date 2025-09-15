import React from "react";
import {
  ServiceContainer,
  Serviceleft,
  Servicerigth,
  ServiceWrapper,
} from "./ServicesStyle";
import Button from "./Button";
import { LuCircleArrowRight } from "react-icons/lu";
import { FaLink } from "react-icons/fa6";
import { FcCollaboration } from "react-icons/fc";
import { AiOutlineContainer } from "react-icons/ai";
import { GrAnnounce } from "react-icons/gr";

const Services = () => {
  const details = [
    {
      id: 1,
      title: "Brand Consulting",
      text: "We shape your brand's voice and visions using insights, creativity and market understanding",
      icon: <FcCollaboration />,
    },
    {
      id: 2,
      title: "Performance Marketing",
      text: "ROI-focused campaigns designed to maximize conversations and drive measurable growth",
      icon: <FaLink />,
    },
    {
      id: 3,
      title: "Content Marketing",
      text: "Content that does not only engages but also build brand loyalty and foster long-term relationships with your audience",
      icon: <AiOutlineContainer />,
    },
    {
      id: 4,
      title: "Campaign Development",
      text: "Our integrated campaigns anr strategically designed to drive meaninigful engagement and archieve tangeble outcome",
      icon: <GrAnnounce />,
    },
  ];
  return (
    <ServiceContainer>
      <ServiceWrapper>
        <Serviceleft>
          <Button className="smart_btn" text="Our Services" />
          <h1>Our Marketing Solution</h1>
          <p>
            We deliver tailored marketing solutions designed to <br /> scale
            your barnd and drive measurable results
          </p>
          <Button
            className="start_btn"
            text="Read More"
            icon={<LuCircleArrowRight />}
          />
        </Serviceleft>
        <Servicerigth>
          {details.map((item) => (
            <div className="content" key={item.id}>
              <div className="title_bar">
                <div className="icons">{item.icon}</div>
                <h3>{item.title}</h3>
              </div>
              <p>{item.text}</p>
            </div>
          ))}
        </Servicerigth>
      </ServiceWrapper>
    </ServiceContainer>
  );
};

export default Services;
