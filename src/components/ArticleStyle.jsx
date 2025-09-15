import styled from "styled-components";

export const Articlecontainer = styled.div`
  width: 100%;
  height: 90vh;
  min-height: max-content;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const ArticleWrapper = styled.div`
  width: 80%;
  height: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  @media only screen and (max-width: 1029px) {
    width: 95%;
    height: 150vh;
    min-height: max-content;
  }

  .about_article {
    width: 100%;
    height: 20%;
    display: flex;
    justify-content: space-between;

    @media only screen and (max-width: 880px) {
      flex-direction: column;
      align-items: center;
      gap: 2rem;
    }

    .about_article_text {
      width: 40%;
      height: 100%;
      padding: 0.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;

      h2 {
        font-size: 1.8rem;
        color: #3553f9;
      }

      p {
        color: gray;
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
    }

    .about_article-direction {
      width: 30%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.5rem;
      padding: 0.5rem;

      @media only screen and (max-width: 880px) {
        justify-content: center;
      }

      .left_content {
        width: 3rem;
        height: 3rem;
        border: 0.01rem solid gray;
        background-color: #fff;
        border-radius: 2rem;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 2rem;
        cursor: pointer;
      }

      .right_content {
        width: 3rem;
        height: 3rem;
        border: 0.01rem solid gray;
        background-color: #3553f9;
        border-radius: 2rem;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 2rem;
        cursor: pointer;
      }
    }
  }

  .article_content {
    width: 100%;
    height: 65%;
    display: flex;
    gap: 0.6rem;
    align-items: center;

    @media only screen and (max-width: 880px) {
      flex-direction: column;
      height: 80%;
    }

    .firstArticle {
      width: 75%;
      height: 100%;
      background-color: #fff;
      padding: 0.7rem;
      display: flex;
      flex-direction: column;
      border-radius: 1rem;
      box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.63);

      @media only screen and (max-width: 880px) {
        width: 70%;
        height: 90%;
      }

      .profile_container {
        width: 100%;
        height: 70%;
        border-radius: 1rem;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 1rem;
        }
      }

      .profile_time {
        width: 100%;
        height: 15%;
        border-bottom: 0.01rem solid gray;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .profile {
          display: flex;
          align-items: center;
          gap: 1rem;

          .profile_pic {
            width: 3rem;
            height: 3rem;
            border-radius: 2rem;
            background: #000;
          }

          .profile_name {
            display: flex;
            flex-direction: column;
            gap: 0.3rem;

            p {
              color: gray;
            }
          }
        }

        .time {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          color: gray;
        }
      }

      .about_info {
        height: 15%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 0.4rem;

        p {
          color: gray;
        }
      }
    }

    .secondArticle {
      width: 25%;
      height: 100%;
      background-color: #fff;
      padding: 0.7rem;
      border-radius: 1rem;
      display: flex;
      flex-direction: column;
      box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.63);

      @media only screen and (max-width: 880px) {
        width: 70%;
      }

      .profile_container {
        width: 100%;
        height: 70%;
        border-radius: 1rem;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 1rem;
        }
      }

      .profile_time {
        width: 100%;
        height: 15%;
        border-bottom: 0.01rem solid gray;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .profile {
          display: flex;
          align-items: center;
          gap: 1rem;

          .profile_pic {
            width: 3rem;
            height: 3rem;
            border-radius: 2rem;
            background: #000;
          }

          .profile_name {
            display: flex;
            flex-direction: column;
            gap: 0.3rem;

            h4 {
              font-size: 0.9rem;
            }

            p {
              font-size: 0.8rem;
              color: gray;
            }
          }
        }

        .time {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          color: gray;
        }
      }

      .about_info {
        height: 15%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 0.4rem;

        p {
          color: gray;
        }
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
  }
`;
