import styled from "styled-components";
import { NavLink } from "react-router-dom";

// 사이트 공통 색상
export const C = {
  pine: "#1e4031",
  deep: "#13291f",
  ink: "#1b2420",
  muted: "#5d6a63",
  line: "#e2e6e3",
  soft: "#f3f6f4",
  accent: "#d1406f",
};

export const Page = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 56px 20px 80px;
`;

export const Title = styled.h2`
  margin: 0 0 8px;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: ${C.ink};
`;

export const Lead = styled.p`
  margin: 0 0 32px;
  font-size: 17px;
  color: ${C.muted};
`;

export const Card = styled.section`
  background: #fff;
  border: 1px solid ${C.line};
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 2px rgba(19, 41, 31, 0.04);
  h3 {
    margin: 0 0 6px;
    font-size: 20px;
    font-weight: 700;
    color: ${C.ink};
  }
  p {
    margin: 0 0 14px;
    color: ${C.muted};
  }
`;

export const Grid = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
`;

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

// 유튜브 영상 링크 (새 탭에서 열림)
export const VideoLink = styled.a.attrs({
  target: "_blank",
  rel: "noopener noreferrer",
})`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 16px;
  border-radius: 999px;
  background: ${C.soft};
  color: ${C.pine};
  font-weight: 700;
  font-size: 15px;
  text-decoration: none;
  transition: background 0.15s, color 0.15s;
  &::before {
    content: "▶";
    font-size: 10px;
    color: ${C.accent};
  }
  &:hover {
    background: ${C.pine};
    color: #fff;
  }
  &:hover::before {
    color: #fff;
  }
`;

export const Tab = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid ${C.line};
  color: ${C.ink};
  font-weight: 700;
  text-decoration: none;
  &.active {
    background: ${C.pine};
    border-color: ${C.pine};
    color: #fff;
  }
`;

export const Photo = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 16px;
  background: ${C.soft};
`;
