import { Header } from "../../molecules/Header/header"
import * as S from "./list.styles"
import { Product } from "../../molecules/Product/product"
import { productList } from "../../molecules/productList"

export const List = () => {
    return(
        <S.Container>
            <Header color="black"/>
            <S.Headline>
                <h1>Icon Series</h1> <br />
                <p>The most iconic shoes from the past decade, style is not a problem</p> <br />
                <S.Content>
                    {productList.map((product)=>
                        <Product marginLeft="20px" name={product.name} img={product.img} description={product.description} price={product.price}/>
                    )}
                </S.Content>
                <S.Content>
                    {productList.map((product)=>
                        <Product marginLeft="20px" name={product.name} img={product.img} description={product.description} price={product.price}/>
                    )}
                </S.Content>
            </S.Headline>
        </S.Container>  
    )
}