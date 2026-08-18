import { useState } from "react"


function Category({setFilteredMovies, allMoviesData, filteredMovies}){
     const [moovies] = useState(["Action", "Comedy", "Romance", "Thriller", "Horror"])
    //  const [filteredmoovies,setGenrefiltered] = useState(allMovies)
    return(
         <ul className="list-group">
            <li className="list-group-item" style={{cursor:"pointer"}} onClick={()=>setFilteredMovies(allMoviesData)}>All Genre</li>
        {moovies.map((el)=>(
            <li key={el} className="list-group-item" style ={{cursor :"pointer"}} onClick={()=>setFilteredMovies(allMoviesData.filter((movies)=>(movies.genre === el)))}>{el}</li>
        ))}
        </ul>
        
    )
}
export default Category
