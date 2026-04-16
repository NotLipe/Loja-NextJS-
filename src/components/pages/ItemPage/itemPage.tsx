import { Header } from "../../molecules/Header/header"
import * as S from "./itemPage.styles"
import { Product } from "../../molecules/Product/product"
import { productList } from "../../molecules/productList"

export const ItemPage = () => {
    return(
        <>
            <S.Container>
                <Header color="black"/>
                <div className="article">
                    <img src="./photo_6.png" alt="" className="tumb"/>
                    <S.Section>
                        <h1 className="title">Air Jordan 1</h1> <br />
                        <p className="description">Icons</p> <br />
                        <h2 className="price">$119,90</h2> <br />
                        <p className="description">Body text for describing what this product is and why this product is simply a must-buy.</p>
                        <br /> <br />
                        <button className="buy">Add to Cart</button>
                    </S.Section>
                </div>
                <h1 className="title2">Related Products</h1>
                <div className="page">
                    {productList.map((product)=>
                        <Product marginLeft="20px" name={product.name} img={product.img} description={product.description} price={product.price}/>
                    )}
                </div>
            </S.Container>
        </>
    )
}