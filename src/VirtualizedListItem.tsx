interface ListItemProps {
  listItem: {name: string}
}

const ListItem = (
  {listItem} : ListItemProps
) => {
  return (
    <div style={{width: '500xp', height: '500px', border: '1px solid #000', borderRadius: '5px'}}>
      {listItem.name}
    </div>
  )
}
export default ListItem;