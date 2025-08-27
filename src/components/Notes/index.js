import {v4 as uuidv4} from 'uuid'
import {useState} from 'react'
import NoteItem from '../NoteItem'

import {
  BgContainer,
  MainContainer,
  Heading,
  Form,
  TitleInput,
  DescTextArea,
  Button,
  EmptyListImageContainer,
  EmptyListHeading,
  EmptyListPara,
  Image,
  NotesListContainer,
} from './styledComponents'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [notesList, setNotesList] = useState([])

  const handleSubmit = event => {
    event.preventDefault()
    const newNote = {id: uuidv4(), title, description}

    setNotesList(prevNotes => [...prevNotes, newNote])
    setTitle('')
    setDescription('')
  }

  const displayEmptyList = () => (
    <EmptyListImageContainer>
      <Image
        src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
        alt="notes empty"
      />
      <EmptyListHeading>No Notes Yet</EmptyListHeading>
      <EmptyListPara>Notes you add will appear here</EmptyListPara>
    </EmptyListImageContainer>
  )

  const displayNotesList = () => (
    <NotesListContainer>
      {notesList.map(each => (
        <NoteItem key={each.id} details={each} />
      ))}
    </NotesListContainer>
  )

  return (
    <>
      <BgContainer>
        <MainContainer>
          <Heading>Notes</Heading>
          <Form onSubmit={handleSubmit}>
            <TitleInput
              type="text"
              placeholder="Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
            <DescTextArea
              rows={4}
              placeholder="Take a Note..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
            <Button type="submit">Add</Button>
          </Form>

          {notesList.length === 0 ? displayEmptyList() : displayNotesList()}
        </MainContainer>
      </BgContainer>
    </>
  )
}

export default Notes
