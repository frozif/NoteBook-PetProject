export const LocalApi = {
    getList: async () => {
    const data = localStorage.getItem('cards');
    return data ? JSON.parse(data) : [];
  },

    addList: async (valueTitle, valueSubTitle) => {
    const cards = await LocalApi.getList();

     const newCard = {
      id: Date.now(),
            title: valueTitle,
      subtitle: valueSubTitle,
    };
       const updatedCards = [...cards, newCard];
    localStorage.setItem('cards', JSON.stringify(updatedCards));

    return newCard;
  },

    removeList: async (card) => {
    const cards = await LocalApi.getList();

    const filtered = cards.filter(item => item.id !== card.id);

    localStorage.setItem('cards', JSON.stringify(filtered));

    return filtered;
  },

    editList: async (data) => {
    if (!data?.id) return;

    const cards = await LocalApi.getList();

    const updated = cards.map(item =>
      item.id === data.id
        ? { ...item, title: data.title, subtitle: data.subtitle }
        : item
    );

    localStorage.setItem('cards', JSON.stringify(updated));

    return data;
  }
}