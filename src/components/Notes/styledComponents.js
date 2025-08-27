import styled from 'styled-components'

export const BgContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: start;
  min-height: 100vh;
  background-color: #fff;
  font-family: 'Roboto', sans-serif;
`

export const MainContainer = styled.div`
  width: 90%;
  max-width: 850px;
  padding: 20px;
  text-align: center;
`

export const Heading = styled.h1`
  font-size: 32px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 40px;
  font-family: Bree Serif;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 5px;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.5);
  gap: 10px;
  padding: 20px;
  margin-bottom: 30px;
`

export const TitleInput = styled.input`
  padding: 10px;
  font-size: 16px;
  border: none;
  border-radius: 5px;
  outline: none;

  &:focus {
    border-color: #5d9cec;
  }
`

export const DescTextArea = styled.textarea`
  padding: 10px;
  font-size: 16px;
  border: none;
  border-radius: 5px;
  outline: none;
  resize: none;

  &:focus {
    border-color: #5d9cec;
  }
`

export const Button = styled.button`
  padding: 10px 15px;
  font-size: 16px;
  font-weight: 500;
  color: #ffffff;
  background-color: #5d9cec;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  align-self: end;

  &:hover {
    background-color: #4a89dc;
  }
`

export const EmptyListImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 50px;
  color: #7f8c8d;
`
export const EmptyListHeading = styled.h1`
  font-size: 25px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 3px;
`

export const EmptyListPara = styled.p`
  font-size: 18px;
  color: #7f8c8d;
  line-height: 1.6;
`

export const Image = styled.img`
  width: 150px;
  margin-bottom: 10px;
`

export const NotesListContainer = styled.ul`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-inline: 20px;
  list-style-type: none;

  @media (max-width: 950px) {
    justify-content: space-evenly;
  }
`
