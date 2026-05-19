import   xIcon from '../app/icon/xBtonSearch.svg'
import useTasks from '../entities/model/useTasks'
import TaskApi from '../shared/api/taskApi'


function InputPanel(
  {setValueTitle,
     valueTitle, 
     valueSubTitle,
      setValueSubTitle,
      valueSearch,
      setValueCards,
     setValueSearch, 
     valueCards}

){


   return(
        <section className="Notebook_InputPanel">
        <form onSubmit={ async (event)=>{
  event.preventDefault()
  const newCard = {
    title: valueTitle,
    subtitle: valueSubTitle
  }
  
    const savedCard = await TaskApi.addList(valueTitle, valueSubTitle);

        setValueCards(prev => {
  const safe = Array.isArray(prev) ? prev : [];
  return [...safe, savedCard];
});
  setValueTitle('')
   setValueSubTitle('')
   setValueSearch('')
 }}  className="Notebook_InputPanel_main">
<input  
 placeholder="Введите заголовок" 
  className={`Notebook_InputPanel_title ${!valueTitle.trim() ? 'error' : ''}`}
  value={valueTitle}
  onChange={(event)=>{
    setValueTitle(event.target.value)
  }}
  >
  </input>
         {valueTitle.length  == 0, !valueTitle.trim() && <span style={{color: 'red'}}>Введите заголовок</span>  }
 <textarea
  className={`Notebook_InputPanel_Panel ${!valueSubTitle.trim() ? 'error' : ''}`}
   placeholder='Напишите  заметку' 
   value={valueSubTitle}
   onChange={(event)=>{
    setValueSubTitle(event.target.value)
   }}
   >
 </textarea>
       {valueSubTitle.length  == 0, !valueSubTitle.trim() && <span style={{color: 'red'}}>Введите описание</span>  }
   <div className="search">
        <input className='Notebook_InputPanel_PanelSearch' placeholder='Поиск Текста' type="text" value={valueSearch} onChange={(event)=>{
        setValueSearch(event.target.value)
     
      }} /> <br/>
    {valueSearch.length > 0 ?       <button
       className="Xdelete_Search_btn  xBtnMain  " 
         type="button" 
         onClick={()=>{
        setValueSearch('')
         }}
         >
        <img src={xIcon} alt="" title="Очистить" />
        </button> : ''}
   </div>
             {valueSearch.length  == 0, !valueSearch.trim() && <span style={{color: 'red'}}>Введите текст для Поиска</span>  }
 <button 
 type='submit' 
  className='Notebook_InputPanel_AddBtn'
  disabled={!valueTitle || !valueSubTitle}
  >Add</button>
      </form>
     </section>
   )
}


export default InputPanel