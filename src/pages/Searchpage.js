import styled from 'styled-components';

const Container = styled.div`
    flex: 1;  // use flex: 1 for all the pages container.
    padding: 10px;
`;

const InnerContainer = styled.div`
    width: 600px;
    background: green;
    margin: auto;

    @media screen and (max-width: 800px){
        width: 100%;
    }
`;

const Searchpage = () => {
    return (
        <Container>
            <InnerContainer>
                search
            </InnerContainer>
        </Container>
    )
}

export default Searchpage