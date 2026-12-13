import Mt_2 from "./Mt_2.jpg";
import Mt_3 from "./Mt_3.jpg";
import Mt_4 from "./Mt_4.jpg";
import { Page, Title, Lead, Grid, Photo } from "./ui";

const photos = [Mt_2, Mt_3, Mt_4];

const Bb = () => {
  return (
    <Page>
      <Title>북한산 포럼</Title>
      <Lead>주말에는 주로 북한산 산행으로</Lead>
      <Grid>
        {photos.map((src, i) => (
          <Photo key={i} src={src} alt="북한산 산행" loading="lazy" />
        ))}
      </Grid>
    </Page>
  );
};
export default Bb;
