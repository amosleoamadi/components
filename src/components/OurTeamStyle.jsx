import styled from "styled-components";

export const TeamContainer = styled.div`
  width: 100%;
  height: 90vh;
  background-color: #c2b7b777;
  display: flex;
  justify-content: center;

  @media only screen and (max-width: 1029px) {
    height: max-content;
  }
`;
export const TeamWrapper = styled.article`
  width: 80%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 1rem;

  @media only screen and (max-width: 1029px) {
    width: 95%;
    min-height: max-content;
  }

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
    font-size: 2rem;
    color: #3553f9;
  }

  p {
    text-align: center;
    font-size: 1rem;
    color: gray;
  }
`;
export const TeamMembers = styled.div`
  width: 85%;
  height: 90%;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  align-items: center;

  @media only screen and (max-width: 1029px) {
    width: 95%;
    height: max-content;
  }

  .container {
    width: 48%;
    height: 45%;
    background-color: #fff;
    box-shadow: 0px 0px 8px 4px rgba(0, 0, 0, 0.12);
    border-radius: 1rem;
    display: flex;
    gap: 1rem;
    padding: 0.8rem;

    @media only screen and (max-width: 1029px) {
      width: 40%;
      min-height: max-content;
      flex-direction: column;
    }

    @media only screen and (max-width: 880px) {
      width: 60%;
    }

    .imageContent {
      width: 47%;
      height: 100%;
      border-radius: 1rem;
      background-color: #000;

      @media only screen and (max-width: 1029px) {
        width: 100%;
      }

      img {
        width: 100%;
        height: 90%;
        object-fit: cover;
        border-radius: 1rem;
      }
    }

    .textcontent {
      width: 50%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 1rem;

      @media only screen and (max-width: 1029px) {
        width: 100%;
      }

      h3 {
        font-size: 1.3rem;
        font-weight: 600;
      }

      h5 {
        color: orangered;
      }

      p {
        text-align: start;
        color: gray;
      }
    }

    .social {
      display: flex;
      gap: 0.5rem;
      font-size: 1.5rem;

      p {
        color: #000;
      }
    }
  }
`;
