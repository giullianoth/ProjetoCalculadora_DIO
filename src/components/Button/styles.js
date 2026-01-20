import styled from "styled-components"

export const ButtonContainer = styled.button`
    cursor: pointer;
    padding: 12px;
    border-radius: 5px;
    border: none;
    background-color: #a44dda;
    font-size: 1.6em;
    color: #FAFAFA;
    flex-basis: calc((100% / 4) - 12px + (12px / 4));
    transition: 0.3s;

    &:hover {
        opacity: 0.7;
    }
`