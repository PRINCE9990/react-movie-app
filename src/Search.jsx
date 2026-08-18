function Search({ moviesdata,setAllMoviesData ,setFilteredMovies,filteredMovies,allMoviesData}) {
  return (
    <div>
      <p>Showing {moviesdata} movies from the database</p>
      <div className ="input-group ">
        <input
          type="text"
          className ="form-control"
          placeholder="Search..."
          aria-describedby="basic-addon1"
          onChange={(e) => setFilteredMovies(allMoviesData.filter(m => m.title.toLowerCase().includes(e.target.value.toLowerCase())))}
        />
        
         <button type="button" className ="btn btn-primary ">
        Search
      </button>
      </div>
     
      </div>
  );
}
export default Search;