import styled from "styled-components";

export const ServiceContainer = styled.div`
  width: 100%;
  height: 65vh;
  min-height: max-content;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const ServiceWrapper = styled.div`
  width: 80%;
  height: 90%;
  display: flex;
  justify-content: space-between;

  @media only screen and (max-width: 1029px) {
    width: 95%;
    /* height: max-content; */
  }

  @media only screen and (max-width: 880px) {
    flex-direction: column;
    min-height: max-content;
  }
`;
export const Serviceleft = styled.div`
  width: 40%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
  align-items: flex-start;

  @media only screen and (max-width: 880px) {
    width: 90%;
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
  }

  h1 {
    font-size: 3.8rem;
    font-weight: 500;
    color: #1354eaba;
  }

  p {
    font-size: 1.3rem;
    color: gray;
  }
`;
export const Servicerigth = styled.div`
  width: 50%;
  height: 100%;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media only screen and (max-width: 880px) {
    width: 90%;
  }

  .content {
    width: 100%;
    height: 22%;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    .title_bar {
      display: flex;
      gap: 0.5rem;
      align-items: center;

      .icons {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 2rem;
        background-color: #eee;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1rem;
      }

      h3 {
        font-size: 1.5rem;
      }
    }

    p {
      font-size: 1rem;
      color: gray;
    }
  }
`;
