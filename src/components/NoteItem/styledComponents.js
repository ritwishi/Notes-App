import styled from 'styled-components'

export const NoteListItem = styled.li`
  width: 100%;
  max-width: 250px;
  background-color: #ffffff;
  border: 1px solid #dcdcdc;
  border-radius: 10px;
  padding: 18px 15px;
  text-align: left;
  // box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
  }
`

export const NoteHeading = styled.h1`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  margin-bottom: 10px;
  word-wrap: break-word;
`

export const NoteDesc = styled.p`
  font-size: 14px;
  color: #7f8c8d;
  line-height: 1.6;
  word-wrap: break-word;
`
