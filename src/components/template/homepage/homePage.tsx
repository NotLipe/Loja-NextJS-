import { ALtCard } from "../../molecules/AltCard/altCard"
import { Card } from "../../molecules/Card/card"
import { Header } from "../../molecules/Header/header"
import { Item } from "../../molecules/Item/item"
import { Product } from "../../molecules/Product/product"
import { Banner } from "../../organisms/Banner/banner"
import * as S from "./homePage.styles" 

export const HomePage = () => {
    return(
        <S.Container>
            <>
                <Header color="white"/>
                <style></style>
                <Banner />
                <Card />
                <ALtCard />
                <h1 className='rowtitle'>Best Sellers</h1>
                <div className='page'>
                <Item />
                <div className='section'>
                    <Product marginLeft='50px' name="Air Jordan 4" img='photo_5.png' description='depois eu coloco alguma coisa aqui' price='149,90'/>
                    <Product marginLeft='50px' name="Air jordan 1" img='photo_6.png' description='depois eu coloco alguma coisa aqui' price='119,90'/>
                </div>
                </div>
            </>
        </S.Container>
    )
}