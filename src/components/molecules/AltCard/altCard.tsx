import * as S from "./altCard.styles"

type AltCardProps = {
  openList?: () => void
}

export const ALtCard = ({openList}: AltCardProps) => {
    return(
        <S.Container>
          <S.Photo>
            <img src="./photo_3.png" alt=""/>
          </S.Photo>
        <S.Info>
          <h1>Sports</h1>
          <br />
          <p>Full comfort for you to beat all fo you records wiith style</p>
          <br />
          <button onClick={openList}>Buy Now</button>
        </S.Info>
      </S.Container>
    )
}