import styled from "styled-components";

type ProductProps = {
  height?: string;
  width?: string;
  marginLeft?: string;
}

export const Container = styled.div<ProductProps>`
  margin-left: ${(props) => props.marginLeft ?? '50px'};
  height: 390px;
  font-family: inherit;

  h2{
    font-size: 16px;
  }

  .description{
    font-size: 18px;
    opacity: 75%;
  }

  .tumbnail{
    height: ${(props) => props.height ?? '310px'};
    width: ${(props) => props.width ?? '310px'};
    cursor: pointer;
  }

  `
  export const Title = styled.div`
    color: black;
    font-size: 24px;
  `