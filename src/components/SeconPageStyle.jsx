import styled from "styled-components";

export const SecondContainer = styled.div`
  width: 100%;
  height: 60vh;
  min-height: max-content;
  display: flex;
  background-color: #c2b7b777;
  justify-content: center;
  padding: 1rem;

  @media only screen and (max-width: 880px) {
    height: 100vh;
  }
`;
export const Scondwrapper = styled.div`
  width: 80%;
  height: 100%;
  display: flex;
  justify-content: space-between;

  @media only screen and (max-width: 1029px) {
    width: 95%;
    gap: 3rem;
  }

  @media only screen and (max-width: 880px) {
    width: 100%;
    align-items: center;
    flex-direction: column;
  }

  .image_holder {
    width: 40%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    @media only screen and (max-width: 880px) {
      width: 90%;
      align-items: center;
      flex-direction: column;
    }

    .image_contente {
      width: 70%;
      height: 90%;
      border-radius: 1.5rem;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 1.5rem;
      }
    }

    .sidetext_bar {
      width: 35%;
      height: 35%;
      min-height: max-content;
      background-color: #ffffff;
      position: absolute;
      right: 0;
      border-radius: 1.5rem;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      align-items: flex-start;

      .sales_btn {
        padding: 0.6rem;
        border-radius: 3rem;
        border: none;
        font-size: 1.5rem;
        background-color: #3553f9;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
        cursor: pointer;
      }

      h4 {
        color: gray;
        font-size: 1rem;
      }

      p {
        font-size: 1.2rem;
        font-weight: 600;
      }
    }
  }

  .text_holder {
    width: 40%;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    align-items: flex-start;

    @media only screen and (max-width: 880px) {
      width: 90%;
      align-items: center;
    }

    h1 {
      font-size: 3.8rem;
      font-weight: 500;
      color: #1354eaba;

      @media only screen and (max-width: 880px) {
        text-align: center;
        font-size: 3rem;
      }
    }

    p {
      font-size: 1.3rem;
      color: gray;

      @media only screen and (max-width: 880px) {
        text-align: center;
      }
    }

    .smart_btn {
      width: 10rem;
      height: 2rem;
      padding: 1rem;
      border: 0.05rem solid gray;
      border-radius: 1.5rem;
      background-color: #fff;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;

      &:hover {
        background-color: #3553f9;
        border: none;
        color: white;
      }
    }

    .start_btn {
      width: 10rem;
      height: 3rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      border-radius: 2rem;
      border: none;
      background-color: #3553f9;
      color: white;
      cursor: pointer;

      @media only screen and (max-width: 1029px) {
        padding: 1rem;
      }
    }
  }
`;
