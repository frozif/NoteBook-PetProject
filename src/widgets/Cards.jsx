import { useState } from 'react';
import useTasks from '../entities/model/useTasks';
import Card from '../entities/ui/Card';
const Cards = ({search, setSearch}) => {
 
const {
    edit,
    editData,
    activeId,
    setEdit,
    deleteSearchBtn,
    setEditData,
    updateTitle,
    editResult
}= useTasks(setSearch);
return (
<>
{  search.map((card ) => {
 return <Card 
          key={card.id}
          card={card}
          activeId={activeId}
          edit={edit}
          editData={editData}
          setEdit={setEdit}
          setEditData={setEditData}
          deleteSearchBtn={deleteSearchBtn}
          updateTitle={updateTitle}
          editResult={editResult}

 /> 
  })}
</>
)

};

export  default Cards