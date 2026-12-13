import { Link, NavLink, Outlet } from "react-router-dom";
import styled from "styled-components";
import { C } from "./ui";

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: ${C.deep};
  color: #fff;
`;

const Bar = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
`;

const Brand = styled(Link)`
  color: #fff;
  text-decoration: none;
  h1 {
    margin: 0;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.02em;
  }
  span {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.7);
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    color: rgba(255, 255, 255, 0.85);
    font-weight: 600;
    text-decoration: none;
  }
  a:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }
  a.active {
    color: #fff;
    background: ${C.pine};
    box-shadow: inset 0 -2px 0 ${C.accent};
  }
`;

const Footer = styled.footer`
  background: ${C.deep};
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  div {
    max-width: 1100px;
    margin: 0 auto;
    padding: 28px 20px;
  }
`;

const menu = [
  ["/", "Home"],
  ["/bb", "포럼"],
  ["/aa", "원정"],
  ["/cc", "행사"],
];

const Layout = () => {
  return (
    <>
      <Header>
        <Bar>
          <Brand to="/">
            <h1>북한산 포럼</h1>
            <span>마산중·마산고 수도권 동창 산행 모임</span>
          </Brand>
          <Nav>
            {menu.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {label}
              </NavLink>
            ))}
          </Nav>
        </Bar>
      </Header>

      <Outlet />

      <Footer>
        <div>북한산 포럼 · 2002년부터 이어온 토요일 산행 모임</div>
      </Footer>
    </>
  );
};
export default Layout;
