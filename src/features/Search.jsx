

export  const filteredCard  = ({ valueCards = [], valueSearch = '' }) => {
  const search = valueSearch.toLowerCase();

return valueCards.filter(({ title = '' }) =>
    title.toLowerCase().includes(search)
  );
};