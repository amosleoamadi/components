import React from "react";
import {
  PriceContainer,
  PriceHeader,
  PriceTags,
  PriceWrapper,
} from "./PricingStyle";
import Button from "./Button";
import { LuCircleArrowRight } from "react-icons/lu";

const Pricing = () => {
  return (
    <PriceContainer>
      <PriceWrapper>
        <PriceHeader>
          <div className="about_pricing">
            <Button className="smart_btn" text="Pricing" />
            <h2>
              Our Pricing Is Clear <br /> And Transparent
            </h2>
          </div>
          <div className="about_pricing_details">
            <p>
              No hidden fees no suprises - just honest <br /> pricing built to
              scale with your business
            </p>
          </div>
        </PriceHeader>
        <PriceTags>
          <div className="yearly_monthly-btn">
            <Button className="month_btn" text="Monthly" />
            <Button className="year_btn" text="Yearly" />
          </div>
          <div className="price_tags">
            <div className="starter">
              <h3>Starter</h3>
              <h4>
                $32 <span>/Month</span>
              </h4>
              <p>For most businesses that want to optimazie web query</p>
              <ul>
                <li>5 keyword-optimized blog close</li>
                <li>Basic SEO audit</li>
                <li>One social media management</li>
                <li>Monthly performance report</li>
                <li>Email support only</li>
              </ul>
              <Button
                className="start_btn"
                text="Choose plan"
                icon={<LuCircleArrowRight />}
              />
            </div>
            <div className="pro">
              <h3>Pro</h3>
              <h4>
                $86 <span>/Month</span>
              </h4>
              <p>For most businesses that want to optimazie web query</p>
              <ul>
                <li>12 blog post + SEO optimazition</li>
                <li>Full website audit</li>
                <li>Manangement of up to three channels</li>
                <li>Bi weekly performance report</li>
                <li>Dedicated marketing consultant</li>
              </ul>
              <Button
                className="start_btn"
                text="Choose plan"
                icon={<LuCircleArrowRight />}
              />
            </div>
            <div className="advanced">
              <h3>Advanced</h3>
              <h4>
                $49 <span>/Month</span>
              </h4>
              <p>For most businesses that want to optimazie web query</p>
              <ul>
                <li>8 blog post/month</li>
                <li>SEO setup for up to 10 pages</li>
                <li>Two social media platform</li>
                <li>Monthly performance report</li>
                <li>Piority support</li>
              </ul>
              <Button
                className="start_btn"
                text="Choose plan"
                icon={<LuCircleArrowRight />}
              />
            </div>
          </div>
        </PriceTags>
      </PriceWrapper>
    </PriceContainer>
  );
};

export default Pricing;
