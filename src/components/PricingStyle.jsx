import styled from "styled-components";

export const PriceContainer = styled.div`
  width: 100%;
  height: 100vh;
  min-height: max-content;
  background-color: #c2b7b777;
  display: flex;
  justify-content: center;
  align-items: center;

  @media only screen and (max-width: 1029px) {
    height: max-content;
  }
`;
export const PriceWrapper = styled.div`
  width: 80%;
  height: 90%;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media only screen and (max-width: 1029px) {
    width: 95%;
    min-height: max-content;
  }
`;
export const PriceHeader = styled.div`
  width: 100%;
  height: 30%;
  display: flex;
  justify-content: space-between;
  /* align-items: center; */
  padding: 1rem;

  @media only screen and (max-width: 880px) {
    flex-direction: column;
  }

  .about_pricing {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;

    .smart_btn {
      width: 8rem;
      height: 2rem;
      padding: 1rem;
      border: 0.05rem solid gray;
      border-radius: 1.5rem;
      background-color: #fff;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    h2 {
      font-size: 3.6rem;
      font-weight: 500;
      color: #1354eaba;
    }
  }

  .about_pricing_details {
    display: flex;
    align-items: center;
    padding: 1rem;

    p {
      text-align: start;
      font-size: 1.2rem;
      color: gray;
    }
  }
`;
export const PriceTags = styled.div`
  width: 100%;
  height: 68%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  .yearly_monthly-btn {
    width: 17%;
    height: 10%;
    background-color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    border-radius: 1rem;

    @media only screen and (max-width: 1029px) {
      width: 40%;
    }

    .month_btn {
      width: 7.5rem;
      height: 2.99rem;
      border-radius: 1rem;
      border: none;
      background-color: #3553f9;
      cursor: pointer;
      color: white;
    }

    .year_btn {
      width: 7.5rem;
      height: 2.99rem;
      border-radius: 1rem;
      border: none;
      background-color: transparent;
      cursor: pointer;

      &:hover {
        background-color: #3553f9;
        color: white;
      }
    }
  }

  .price_tags {
    width: 100%;
    height: 85%;
    padding: 1rem;
    display: flex;
    justify-content: space-around;

    @media only screen and (max-width: 880px) {
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .starter {
      width: 25%;
      height: 95%;
      background-color: whitesmoke;
      border-radius: 1rem;
      padding: 0.7rem;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;

      @media only screen and (max-width: 880px) {
        width: 50%;
      }

      h3 {
        color: #3553f9;
        font-size: 1.2rem;
      }
      h4 {
        font-size: 2.5rem;

        span {
          font-size: 1rem;
        }
      }
      p {
        font-size: 1rem;
      }
      ul {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;

        li {
          list-style: inside;
        }
      }
      .start_btn {
        width: 100%;
        height: 3rem;
        border-radius: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        color: white;
        background-color: #000;
        border: none;
        cursor: pointer;
      }
    }

    .pro {
      width: 25%;
      height: 98%;
      background-color: #3553f9;
      border-radius: 1rem;
      padding: 0.7rem;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
      color: white;

      @media only screen and (max-width: 880px) {
        width: 50%;
      }

      h3 {
        color: #fff;
        font-size: 1.2rem;
      }
      h4 {
        font-size: 2.5rem;

        span {
          font-size: 1rem;
        }
      }
      p {
        font-size: 1rem;
      }
      ul {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;

        li {
          list-style: inside;
        }
      }
      .start_btn {
        width: 100%;
        height: 3rem;
        border-radius: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        color: black;
        background-color: #fff;
        border: none;
        cursor: pointer;
      }
    }

    .advanced {
      width: 25%;
      height: 95%;
      background-color: whitesmoke;
      border-radius: 1rem;
      padding: 0.7rem;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;

      @media only screen and (max-width: 880px) {
        width: 50%;
      }

      h3 {
        color: #3553f9;
        font-size: 1.2rem;
      }
      h4 {
        font-size: 2.5rem;

        span {
          font-size: 1rem;
        }
      }
      p {
        font-size: 1rem;
      }
      ul {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;

        li {
          list-style: inside;
        }
      }
      .start_btn {
        width: 100%;
        height: 3rem;
        border-radius: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        color: white;
        background-color: #000;
        border: none;
        cursor: pointer;
      }
    }
  }
`;
