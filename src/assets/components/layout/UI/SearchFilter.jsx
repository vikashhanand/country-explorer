export const SearchFilter = ({search, setSearch, filter, setFilter}) =>{
  const handleInputChange = (e) => {
    setSearch(e.target.value);
  };

  return <section className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">

    <input type="text" placeholder="search" value = {search} onChange={handleInputChange} />

    <div className="">
      <select name="filter" id="" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Africa">Africa</option>
        <option value="America">America</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  </section>
}