import * as S from "./product.styles"

type ProductProps = {
  height?: string;
  width?: string;
  marginLeft?: string;
  name?: string;
  img?: string;
  description?: string;
  price?: string;
}

export const Product = ({height, width, marginLeft, name, img, description, price}: ProductProps) => {
    return(
        <>
            <S.Container height={height} width={width} marginLeft={marginLeft}>
                <img src={img} className='tumbnail'/>
                <S.Title>{name}</S.Title>
                <p className='description'>{description}</p>
                <h2 className='price'>${price}</h2>
            </S.Container>
        </>
    )
}