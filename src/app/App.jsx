// Импорт Стилей
import './style/InputPanels.css'
import logo from  './icon/logo.png'
import './style/addBtn.css'
import './style/searchPanel.css'
import './style/addInput.css'
import './style/cardList.css'
import './App.css'
// import '../assets/style/addBtn.css'
// import '../assets/style/searchPanel.css'
// import '../assets/style/addInput.css'
// import '../assets/style/cardList.css'
// -----------
// Импорт Элементов
import { useRef, useEffect, useState } from 'react'
import Cards from '../widgets/Cards'
import { filteredCard } from '../features/Search'
import InputPanel from '../features/InputPanel'
import CardsPanel from '../shared/components/CardsPanel'
import useTasks from '../entities/model/useTasks'



function App(){
const [valueCards, setValueCards] = useState([])
const [ valueSearch, setValueSearch] = useState('')
const [valueTitle, setValueTitle] = useState('')
const [valueSubTitle, setValueSubTitle] = useState('')
const filteredCards = filteredCard({
  valueCards,
  valueSearch 
});

const tasks = useTasks(setValueCards);

return( <div className="Notebook">
    <main className="Notebook_Main">
      <header className="Notebook_Header">
       <a onClick={(event)=>{
event.preventDefault()
       }} href="#"><img src={logo} alt="Логотип" className='logo' /></a>
      </header>
   <InputPanel
   setValueTitle={setValueTitle}
   valueTitle={valueTitle}
   valueSubTitle={valueSubTitle}
   setValueSubTitle={setValueSubTitle}
   valueSearch={valueSearch}
   setValueCards={setValueCards}
   valueCards={valueCards}
   setValueSearch ={setValueSearch }
   />
   <CardsPanel Cards={Cards} filteredCards={filteredCards}  setValueCards={setValueCards}  />
    </main>
         <footer className='Notebook_Footer'>
     </footer>
  </div>
)
}
export default App
