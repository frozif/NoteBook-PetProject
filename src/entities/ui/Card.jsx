import   xIcon from '../../app/icon/xBtonSearch.svg'
import EditBtn from '../../app/icon/EditBtn.svg'
import TaskApi from '../../shared/api/taskApi';
import { memo } from 'react';
const Card  = ({card,activeId,edit, editData, setEdit,  setEditData, deleteSearchBtn, updateTitle, editResult})=>{





return ( 
    <div className={`Notebook_CardsPanel_Main ${activeId.includes(card.id) ? 'active' : null}`} key={card.id}>
          <button
       className="Xdelete_Search_btn " 
         type="button" 
         onClick={()=>{
          TaskApi.removeList(card)
         .then(()=> deleteSearchBtn(card))
         }}
         >
        <img src={xIcon} alt="" title="удалить" />
        </button>
<div className='Notebook_CardsPanel_title_Main'>
          <h2 className={`Notebook_CardsPanel_title`}>{(card.title)}</h2>
<div className='Notebook_CardsPanel_InputEdit'>
            {edit === card.id  ? <input 
          type="text" 
         value={editData?.title || ""}
           onChange={(event)=>{
       setEditData(prev=> ({
    ...prev,
  title: event.target.value
}))
          }}/> : ''
        
        }

</div>
</div>
<div
 className='Notebook_CardsPanel_subtitle_Main'
 contentEditable={editData?.id === card.id}
 suppressContentEditableWarning={true}
 onInput={(event)=>{
  const text =  event.currentTarget.textContent || ""
setEditData(prev=> ({
    ...prev,
  subtitle: text
}))

 }}
 >
  {card.subtitle}
</div>
 <div className='Notebook_CardsPanel_Edit_Panel'>
         <button
         className='Notebook_CardsPanel_Edit' 
         type='button'
        onClick={()=>{
                   setEdit(prev => prev === card.id ? null : card.id);
          setEditData({
  id: card.id,
  title: card.title,
  subtitle: card.subtitle
})
        }} 
         >Редактировать</button>

  {edit === card.id  ? <button className='Notebook_CardsPanel_SaveBtn'  type="button" 
onClick={() => {
    if (!editData?.id) return;
 TaskApi.editList(editData)
  .then(updated => {
      editResult(updated)
      setEdit(null)
    })
}}
>Save</button> : null } 
 </div>
      </div> );
}


export default  memo(Card)