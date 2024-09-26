import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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

const SearchInputContainer = styled.form``;
const SearchInput = styled.input`
    font-size: 16px;
`;
const SearchButton = styled.button``;

const Searchpage = () => {

    const [query, setQuery] = useState();

    const navigate = useNavigate();
    const location = useLocation()
    const searchQuery = new URLSearchParams(location.search);
    const searchedQuery = searchQuery.get('query');

    const handleInputChange = (data) =>{
        const value = data.target.value;

        setQuery(value);
    }

    const search = async(e)=>{
        e.preventDefault();

        if(!query){
            return;
        }

        navigate(`/search?query=${query}`)
    }


    return (
        <Container>
            <InnerContainer>
                <SearchInputContainer onSubmit={search}>
                    <SearchInput value={query} placeholder='Search' onChange={(e)=>handleInputChange(e)} type='text'/>
                    <SearchButton type='submit' onClick={search}>Search</SearchButton>
                </SearchInputContainer>

                {searchedQuery}
            </InnerContainer>
        </Container>
    )
}

export default Searchpage