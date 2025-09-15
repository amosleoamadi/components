import styled from "styled-components";

export const FooterContainer = styled.div`
  width: 100%;
  height: 109vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const FooterWrapper = styled.div`
  width: 80%;
  height: 90%;

  @media only screen and (max-width: 1029px) {
    width: 100%;
    gap: 2rem;
  }
`;
export const FooterAbout = styled.div`
  width: 100%;
  height: 50%;
  display: flex;
  padding: 1rem;

  @media only screen and (max-width: 1029px) {
    flex-direction: column;
    justify-content: flex-start;
    height: 70%;
  }

  .holder_text {
    width: 40%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 0.5rem;

    @media only screen and (max-width: 1029px) {
      width: 90%;
    }

    .smart_btn {
      width: 5rem;
      height: 2rem;
      padding: 1rem;
      border: 0.05rem solid gray;
      border-radius: 1.5rem;
      background-color: #fff;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 1rem;
    }

    h1 {
      font-size: 3rem;
      color: #3553f9;
    }

    .email_input {
      width: 70%;
      min-width: max-content;
      height: 15%;
      display: flex;
      align-items: center;
      border-radius: 1.5rem;
      padding: 0.2rem;
      border: 0.02rem solid gray;

      input {
        width: 14.5rem;
        height: 3rem;
        padding: 0.5rem;
        outline: none;
        border: none;
        background-color: transparent;
      }
      .start_btn {
        width: 6rem;
        height: 3rem;
        border-radius: 1.5rem;
        border: none;
        color: white;
        background-color: #3553f9;
        cursor: pointer;
      }
    }
  }

  .holder_image {
    width: 60%;
    height: 100%;
    border-radius: 1rem;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 1rem;
    }
  }
`;
export const FooterTrileoDetails = styled.div`
  width: 100%;
  height: 40%;
  padding: 1rem;
  display: flex;
  border-bottom: 0.02rem solid gray;

  @media only screen and (max-width: 880px) {
    flex-direction: column;
    min-height: max-content;
  }

  .trileoApp {
    width: 40%;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    .logoPart {
      display: flex;
      gap: 0.7rem;
      align-items: center;

      h3 {
        font-size: 1.5rem;
      }
    }

    p {
      font-size: 1.2rem;
      color: gray;
    }

    .icons {
      display: flex;
      gap: 1rem;
      font-size: 1.5rem;
    }
  }

  .footerList {
    width: 60%;
    height: 100%;
    display: flex;
    justify-content: space-around;

    @media only screen and (max-width: 880px) {
      flex-direction: column;
      min-height: max-content;
      gap: 0.5rem;
    }

    .unoderlist {
      display: flex;
      flex-direction: column;
      gap: 2rem;

      ul {
        display: flex;
        flex-direction: column;
        line-height: 1.8rem;

        li {
          list-style-type: none;
          color: gray;
        }
      }
    }
  }
`;
export const Footerending = styled.div`
  width: 100%;
  height: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
