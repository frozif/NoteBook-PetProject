export const ServerApi = {
  addList:  async (valueTitle, valueSubTitle) => {

  const newCard = {
    title: valueTitle,
    subtitle: valueSubTitle,
  };

  const res = await fetch('http://localhost:3001/list', {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newCard)
  });
   if (!res.ok) {
      throw new Error('Ошибка при создании карточки');
    }

  const savedCard = await res.json();
  

return savedCard
},

 removeList: async (card)=>{
  
  const res =  await fetch(`http://localhost:3001/list/${card.id}`, {
  method: 'DELETE',
  headers: {
          'Content-Type': 'application/json'
  }
})
.then(response => response.json())
 },
 editList: async(data)=>{
 if (!data?.id) return;

  const updateData ={
  title: data.title,
  subtitle: data.subtitle
}

  return fetch(`http://localhost:3001/list/${data.id}`, {
method : 'PATCH',
headers: {
      'Content-Type': 'application/json'
},
body: JSON.stringify(
updateData
)
})
  .then(response => response.json())
  
 }
}


