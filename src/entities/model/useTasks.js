import { useCallback, useRef, useEffect, useState } from 'react';

const useTasks = (setValueCards)=>{
  const [edit, setEdit] = useState(null)
  const [activeId, setActiveId] = useState([])
const [editData, setEditData] = useState(null)


const editResult = useCallback(()=>{
  if (!editData) return;
    setValueCards(prev=> prev.map(card => card.id ===  editData.id ? {...card,     title: editData.title,
          subtitle: editData.subtitle } : card))
    setEdit(null);
setEditData(null);
}, [editData, setValueCards])

const  deleteSearchBtn=useCallback((card)=>{
          setActiveId(prev => prev.includes(card.id)
    ? prev.filter(id => id !== card.id)
    : [...prev, card.id])
}, [setActiveId])

const updateTitle =useCallback((value)=>{
      setEditData(prev => ({

   ...prev, title: value
          }))
}, [setEditData])


useEffect(() => {
  fetch('http://localhost:3001/list')
    .then(res => res.json())
    .then(data => setValueCards(data.list))
    .catch(err => console.log('Ошибка:', err))
}, [])


  return {
    edit,
    editData,
    activeId,
    setEdit,
    deleteSearchBtn,
    updateTitle,
    setEditData,
    editResult,
  }
}



export default useTasks 


