import { Outlet } from "react-router-dom";
import styled from "styled-components";
import { C, Page, Title, Tab } from "./ui";

const Tabs = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0 12px;
`;

const Note = styled.p`
  margin: 0 0 32px;
  font-size: 14px;
  color: ${C.muted};
`;

const Aa = () => (
  <Page>
    <Title>원정</Title>
    <Tabs>
      <Tab to="aaa">국내 원정 사이트</Tab>
      <Tab to="aab">해외 원정 사이트</Tab>
    </Tabs>
    <Note>코로나(Covid-19) 이후 - 이전의 자료 유실</Note>
    <Outlet />
  </Page>
);
export default Aa;
