function CardsPanel({Cards, filteredCards, setValueCards}){
  return(
         <section className="Notebook_CardsPanel">
     
<Cards
search={filteredCards}
setSearch={setValueCards}
/>

     </section>
  )
}

export default CardsPanel