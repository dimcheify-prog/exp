import ListItem from "./VirtualizedListItem.tsx";

const VirtualizedList = () => {
  const itemsArray = [
    { name: "Drake" },
    { name: "Halsey" },
    { name: "Camillo Cabello" },
    { name: "Travis Scott" },
    { name: "Bazzi" },
    { name: "Flume" },
    { name: "Nicki Minaj" },
    { name: "Kodak Black" },
    { name: "Tyga" },
    { name: "Buno Mars" },
    { name: "Lil Wayne" },
  ];



  return (
    <div style={{display: 'flex', flexDirection: 'column', rowGap: '30px'}}>
      {
        itemsArray.map((item, index) => (
          <ListItem key={index} listItem={item}/>
        ))
      }
    </div>
  );
};

export default VirtualizedList;