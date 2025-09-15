import React from "react";
import { Articlecontainer, ArticleWrapper } from "./ArticleStyle";
import Button from "./Button";
import { TiArrowLeft, TiArrowRight } from "react-icons/ti";
import Pic1 from "../assets/eyes.webp";
import Pic2 from "../assets/woman.webp";
import { IoMdTime } from "react-icons/io";
import { LuCircleArrowRight } from "react-icons/lu";

const Article = () => {
  return (
    <Articlecontainer>
      <ArticleWrapper>
        <div className="about_article">
          <div className="about_article_text">
            <Button className="smart_btn" text="Creative Growth" />
            <h2>Read Articles</h2>
            <p>
              Explore quick tips and insight to boost your <br /> marketing game
            </p>
          </div>
          <div className="about_article-direction">
            <div className="left_content">
              <TiArrowLeft />
            </div>
            <div className="right_content">
              <TiArrowRight />
            </div>
          </div>
        </div>
        <div className="article_content">
          <div className="firstArticle">
            <div className="profile_container">
              <img src={Pic1} alt="" />
            </div>
            <div className="profile_time">
              <div className="profile">
                <div className="profile_pic"></div>
                <div className="profile_name">
                  <h4>Amadi Amos Leo</h4>
                  <p>Frontend developer</p>
                </div>
              </div>
              <div className="time">
                <IoMdTime />
                <p>10 min read</p>
              </div>
            </div>
            <div className="about_info">
              <h4>Create Impact With Bold Visual Storytelling</h4>
              <p>
                Learn how to craft messages that drive action and deliver
                results
              </p>
            </div>
          </div>
          <div className="secondArticle">
            <div className="profile_container">
              <img src={Pic2} alt="" />
            </div>
            <div className="profile_time">
              <div className="profile">
                <div className="profile_pic"></div>
                <div className="profile_name">
                  <h4>Amadi Amos</h4>
                  <p>Frontend dev</p>
                </div>
              </div>
              <div className="time">
                <IoMdTime />
                <p>10 min read</p>
              </div>
            </div>
            <div className="about_info">
              <h4>Blend Emotion In Design</h4>
              <p>Explore the power of human emotions</p>
            </div>
          </div>
        </div>
        <Button
          className="start_btn"
          text="Read More"
          icon={<LuCircleArrowRight />}
        />
      </ArticleWrapper>
    </Articlecontainer>
  );
};

export default Article;
