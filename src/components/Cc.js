import styled from "styled-components";
import Mt_10 from "./Mt_10.jpg";
import { Page, Title, Card, Photo, VideoLink } from "./ui";

const Layout = styled.div`
  display: grid;
  gap: 24px;
  margin-top: 24px;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  align-items: start;
  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Cc = () => {
  return (
    <Page>
      <Title>행사</Title>
      <Layout>
        <Photo src={Mt_10} alt="캠프파이어" loading="lazy" />
        <Card>
          <h3>마산중 행사</h3>
          <p>2023 4월 둘레길 걷기, 남양주 양수리 마현(제상철관장) 으로 1차 행사를 하다</p>
          <p>의견 수렴 결과 더 이상 이와 같은 영상은 공개 하지 않습니다</p>
          <VideoLink href="https://youtu.be/dgx4Ur0AnA4">행사-비디오</VideoLink>
        </Card>
      </Layout>
    </Page>
  );
};
export default Cc;
