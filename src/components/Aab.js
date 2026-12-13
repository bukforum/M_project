import styled from "styled-components";
import { C, Card, VideoLink } from "./ui";

const Steps = styled.ol`
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: grid;
  gap: 12px;
  li {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr);
    gap: 16px;
    align-items: start;
    padding: 18px 20px;
    border-radius: 14px;
    background: ${C.soft};
  }
  b {
    display: grid;
    place-items: center;
    height: 64px;
    border-radius: 12px;
    background: ${C.pine};
    color: #fff;
    font-size: 14px;
    line-height: 1.2;
    text-align: center;
  }
  h4 {
    margin: 0 0 4px;
    font-size: 18px;
    color: ${C.ink};
  }
  a {
    background: #fff;
  }
  p {
    margin: 0 0 10px;
    color: ${C.muted};
  }
`;

const Soon = styled.span`
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px dashed ${C.muted};
  color: ${C.muted};
  font-weight: 700;
  font-size: 14px;
`;

const days = [
  {
    tag: "day1",
    name: "미즈가미네 구간",
    route: "이토군 고야조-고야산 에서 요시노군 노세가와라-기타이마니시 까지",
    label: "고헤치 day1",
    url: "https://youtu.be/weYfIMuNkxA",
  },
  {
    tag: "day2",
    name: "오바코 구간",
    route: "요시노군 노세가와라-기타이마니시 에서 요시노군 도쓰카와무라-이모제 까지",
    label: "고헤치 day2",
    url: "https://youtu.be/_-J0P70-7ng",
  },
  {
    tag: "day3",
    name: "미우라 구간",
    route: "요시노군 도쓰카와무라-이모제 에서 요시노군 도쓰카와무라-히라다니 까지",
    label: "고헤치 day3",
    url: "https://youtu.be/rNspOEwwwyU",
  },
  {
    tag: "day4",
    name: "하테나시 구간",
    route: "요시노군 도쓰카와무라-히라다니 에서 다나베시-혼구초카와유 까지",
    label: "고헤치 day4",
    url: "https://youtu.be/fcs772I2dAA",
  },
];

const Aab = () => {
  return (
    <>
      <h3 style={{ fontSize: 22, margin: "0 0 16px" }}>해외 원정</h3>
      <Card>
        <h3>일본 구마노고도 고헤치 트래킹</h3>
        <p>
          고야산과 구마노 혼구 다이샤를 잇는 참배길 65km가 넘는 경로를 따라
          1000m가 넘는 고개 네 곳을 4일(4월18~19일)에 걸쳐 넘다
        </p>
        <Steps>
          {days.map((d) => (
            <li key={d.tag}>
              <b>{d.tag}</b>
              <div>
                <h4>{d.name}</h4>
                <p>{d.route}</p>
                <VideoLink href={d.url}>{d.label}</VideoLink>
              </div>
            </li>
          ))}
          <li>
            <b>전체</b>
            <div>
              <h4>전구간</h4>
              <p>전영우 교수 촬영,편집.</p>
              <Soon>영상 준비 중</Soon>
            </div>
          </li>
        </Steps>
      </Card>
    </>
  );
};
export default Aab;
