import { useState } from "react";
import styled from "styled-components"

const Container  = styled.div`
    flex: 1;

`;

const FilesViewContainer = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #1C1B1B;
    display: flex;
    align-items: center;
    justify-content: center;
`;
const FileContainer = styled.div`
    
`;
const FileImg = styled.img``;
const FileVideo = styled.video``;

const ArrowContainer = styled.div`

`;

const ImageView = ({files}) => {

    const [currentFile, setCurrentFile] = useState(files[0]);


    return (
        <Container>
            <FilesViewContainer>

            </FilesViewContainer>
        </Container>
    )
}

export default ImageView