import styled from "styled-components";

type HeaderProps = {
    color: string;
}

export const Container = styled.header<HeaderProps>`
    position: relative;

    nav{
        display: flex;
        color: ${(props) => props.color ?? 'white'};
        background: transparent;
        position: absolute;

        h2{
            margin-right: 70px;
            margin-top: 100px;
            cursor: pointer;
        }

        button{
            margin-top: 82px;
            border: 2px solid ${(props) => props.color ?? 'white'};
            background: transparent;
            cursor: pointer;
            font-size: 20px;
            color: ${(props) => props.color ?? 'white'};
        }
    }
`
export const Title = styled.div`
    display: flex;
    font-size: 24px;
    margin-right: 900px;
    margin-left: 100px;
    margin-top: 100px;
    cursor: pointer;
    color: white;
    text-decoration: inherit;
`