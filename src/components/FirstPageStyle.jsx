import styled from "styled-components";

export const FirstContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;

  @media only screen and (max-width: 880px) {
    height: 120vh;
    min-height: max-content;
  }
`;
export const FirstContainerWriteUp = styled.div`
  width: 100%;
  height: 90vh;
  display: flex;
  justify-content: center;
`;
export const WriteupWrapper = styled.article`
  width: 80%;
  height: 100%;
  display: flex;
  align-items: center;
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

  .writeup {
    width: 45%;
    height: 80%;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 1rem;

    @media only screen and (max-width: 880px) {
      width: 100%;
      align-items: center;
    }

    h1 {
      font-size: 5rem;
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

      @media only screen and (max-width: 880px) {
        padding: 1rem;
        width: 10rem;
        display: flex;
        justify-content: center;
        align-items: center;
      }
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

  .Image_container {
    width: 55%;
    height: 80%;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    @media only screen and (max-width: 880px) {
      width: 95%;
    }
  }
`;
