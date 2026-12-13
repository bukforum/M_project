import { Link } from "react-router-dom";
import { Page, Title, Lead } from "./ui";

const NoPage = () => {
  return (
    <Page>
      <Title>404</Title>
      <Lead>찾는 페이지가 없습니다.</Lead>
      <Link to="/">홈으로 돌아가기</Link>
    </Page>
  );
};
export default NoPage;
