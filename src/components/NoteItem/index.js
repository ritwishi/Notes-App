import {NoteListItem, NoteHeading, NoteDesc} from './styledComponents'

const NoteItem = ({details}) => {
  const {title, description} = details

  return (
    <NoteListItem>
      <NoteHeading>{title}</NoteHeading>
      <NoteDesc>{description}</NoteDesc>
    </NoteListItem>
  )
}

export default NoteItem
