import React from "react";
import styled from "styled-components";
import Logo from "../assets/Logo.jpg";
import { LuCircleArrowRight } from "react-icons/lu";
import Button from "./Button";
import { MdOutlineMenu } from "react-icons/md";

const Header = () => {
  return (
    <HeaderContainer>
      <HeaderWrapper>
        <div className="headerLogo">
          <div className="headLogo">
            <img src={Logo} alt="" />
          </div>
          <h3>Triloe</h3>
        </div>
        <HeaderNav>
          <NavItems active>Home</NavItems>
          <NavItems>About</NavItems>
          <NavItems>Service</NavItems>
          <NavItems>Testimonial</NavItems>
          <NavItems>Pricing</NavItems>
          <NavItems>Careers</NavItems>
        </HeaderNav>
        <div className="headerBtn">
          <Button
            className="btn"
            text="Contact us"
            icon={<LuCircleArrowRight />}
          />
          <MdOutlineMenu className="menu_bar" />
        </div>
      </HeaderWrapper>
    </HeaderContainer>
  );
};

export default Header;
const HeaderContainer = styled.div`
  width: 100%;
  height: 6rem;
  display: flex;
  justify-content: center;
  border-bottom: 0.01rem solid gray;
`;
const HeaderWrapper = styled.article`
  width: 80%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media only screen and (max-width: 1029px) {
    width: 95%;
  }

  .headerLogo {
    width: 15%;
    height: 100%;
    display: flex;
    gap: 1rem;
    align-items: center;

    .headLogo {
      width: 2.5rem;
      height: 2.5rem;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    h3 {
      font-size: 1.5rem;
      font-weight: 600;
    }
  }

  .headerBtn {
    width: 15%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-end;

    .btn {
      padding: 1.2rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background-color: #3553f9;
      border: none;
      border-radius: 2rem;
      color: white;
      cursor: pointer;

      @media only screen and (max-width: 880px) {
        display: none;
      }
    }

    .menu_bar {
      display: none;

      @media only screen and (max-width: 880px) {
        display: block;
        font-size: 2rem;
        cursor: pointer;
      }
    }
  }
`;
const HeaderNav = styled.div`
  width: 60%;
  height: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;

  @media only screen and (max-width: 880px) {
    display: none;
  }
`;
const NavItems = styled.nav`
  background-color: ${({ active }) => (active ? "#3553f9" : "transparant")};
  padding: 1rem;
  border-radius: 2rem;
  color: ${({ active }) => (active ? "white" : "black")};
  cursor: pointer;

  &:hover {
    background-color: #3553f9;
    color: white;
  }
`;
