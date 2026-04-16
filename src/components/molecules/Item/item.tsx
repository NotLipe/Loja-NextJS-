import * as S from "./item.styles"

export const Item = () => {
    return(
        <S.Container>
            <S.Box>
                <S.Thumbnail>
                    <img src="photo_full_size.png" alt=""/>
                </S.Thumbnail>
            </S.Box>
            <S.Title>Air Force 1</S.Title>
            <S.Info>The most versatile you are going to see</S.Info>
            <h2>$99,90</h2>
        </S.Container>
    )
}