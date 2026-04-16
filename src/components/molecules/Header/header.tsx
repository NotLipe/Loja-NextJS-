import * as S from "./header.styles"
import { Link } from "react-router-dom"

type HeaderProps = {
    color: string;
}

export const Header = ({color}: HeaderProps) => {
    return(
        <S.Container color={color}>
            <nav>
                <Link to={"/"}>
                    <S.Title>Next Step</S.Title>
                </Link>
                <h2>Page</h2>
                <h2>Page</h2>
                <button>Go to Cart</button>
            </nav>
        </S.Container>
    )
}