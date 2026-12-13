import styled from "styled-components";
import Mt_1 from "./Mt_1.jpg";
import { C, Page } from "./ui";

const Hero = styled.section`
  position: relative;
  min-height: min(72vh, 640px);
  display: flex;
  align-items: flex-end;
  background: ${C.deep} url(${Mt_1}) center / cover no-repeat;
  color: #fff;
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(19, 41, 31, 0) 35%, rgba(19, 41, 31, 0.85) 100%);
  }
  div {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 20px 48px;
  }
  h2 {
    margin: 0 0 12px;
    font-size: clamp(32px, 6vw, 52px);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.02em;
  }
  p {
    margin: 0;
    max-width: 40em;
    font-size: 17px;
    color: rgba(255, 255, 255, 0.9);
  }
`;

const Intro = styled.p`
  margin: 0;
  max-width: 40em;
  font-size: 18px;
  color: ${C.ink};
  strong {
    color: ${C.accent};
  }
`;

const Home = () => {
  return (
    <>
      <Hero>
        <div>
          <h2>주말 산행 모임</h2>
          <p>
            마산중, 마산고등학교 졸업생 중 수도권에 거주하는 모든 동창생들의
            주말(토요일) 산행 모임으로 2002년도 출발하였습니다.
          </p>
        </div>
      </Hero>
      <Page>
        <Intro>
          현재는 각기 다른 여러 친구들의 <strong>즐거운 산행 장소</strong>가
          되고 있습니다.
        </Intro>
      </Page>
    </>
  );
};
export default Home;
