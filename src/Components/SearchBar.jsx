function SearchBar({
  search,
  setSearch,
  fetchMovies
}) {

  function handleKeyDown(event) {

    if (event.key === "Enter") {
      fetchMovies()
    }

  }

  return (
    <div className="search-bar">

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
        onKeyDown={handleKeyDown}
      />

      <button onClick={fetchMovies}>
        Search
      </button>

    </div>
  )
}

export default SearchBar