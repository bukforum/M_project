import { Card, Grid, Links, VideoLink } from "./ui";

const trips = [
  {
    title: "한라산 트래킹",
    videos: [["한라산", "https://www.youtube.com/watch?v=bIyJmbZ80pE&t=132s"]],
  },
  {
    title: "지리산 10차 종주",
    desc: "70대 10명이 3일에 걸쳐 구례에서 성삼재, 천왕봉, 대원사까지 종주",
    videos: [
      ["지리산 day1", "https://www.youtube.com/watch?v=GUPHTqtcsjQ"],
      ["지리산 day2", "https://www.youtube.com/watch?v=sz12Wa-ayEE"],
      ["지리산 day3", "https://www.youtube.com/watch?v=trPoZUKdv7U&t=570s"],
    ],
  },
  {
    title: "북한산",
    videos: [
      ["보토 고개", "https://www.youtube.com/watch?v=eiTpQwK1ARI&t=2s"],
      ["북한산 남쪽 능선", "https://www.youtube.com/watch?v=KFcP62u5FzQ"],
    ],
  },
  {
    title: "북악산",
    videos: [["북악 과 삼청동", "https://www.youtube.com/watch?v=YhzoDevdr88"]],
  },
];

const Aaa = () => {
  return (
    <>
      <h3 style={{ fontSize: 22, margin: "0 0 16px" }}>국내 원정</h3>
      <Grid>
        {trips.map((t) => (
          <Card key={t.title}>
            <h3>{t.title}</h3>
            {t.desc && <p>{t.desc}</p>}
            <Links>
              {t.videos.map(([label, url]) => (
                <VideoLink key={label} href={url}>
                  {label}
                </VideoLink>
              ))}
            </Links>
          </Card>
        ))}
      </Grid>
    </>
  );
};
export default Aaa;
