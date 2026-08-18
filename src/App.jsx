import Navbar from "./Navbar";
import Category from "./Category";
import Search from "./Search";
import Table from "./Table";
import Add from "./Add";
import { useEffect, useState } from "react";

function App() {
  const [filteredMovies,setFilteredMovies] = useState([])
  const [allMoviesData, setAllMoviesData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    fetch("https://api.themoviedb.org/3/movie/popular?api_key=198c90666b11ca0b67ac2ab91d081e11&page=2").then((res)=>{
      if(!res.ok){
        throw new Error("Network response was not ok")
      }
      return res.json();
    })
    .then((data)=>{
      const formattedData = data.results.map((movies, index)=>({
        _id: movies.id || index+1,
        title : movies.title || "Untitled",
        genre: movies.genre.trim() || "Action",
        stock: movies.stock || Math.floor(Math.random() * 8) + 1, 
        rate: movies.rate || (Math.random() * 2 + 3).toFixed(1)
      }))
      setFilteredMovies(formattedData)
      setAllMoviesData(formattedData)
      setLoading(false)
    })
    .catch((error)=>(
      console.error("API fetched error",error)
    ))
    const fallback20Movies = [
          { _id: 1, title: "Inception", genre: "Thriller", stock: 6, rate: 4.8 },
          { _id: 2, title: "The Dark Knight", genre: "Action", stock: 5, rate: 4.9 },
          { _id: 3, title: "Interstellar", genre: "Thriller", stock: 4, rate: 4.7 },
          { _id: 4, title: "The Hangover", genre: "Comedy", stock: 8, rate: 3.8 },
          { _id: 5, title: "Titanic", genre: "Romance", stock: 3, rate: 4.5 },
          { _id: 6, title: "The Conjuring", genre: "Horror", stock: 2, rate: 4.1 },
          { _id: 7, title: "Gladiator", genre: "Action", stock: 7, rate: 4.6 },
          { _id: 8, title: "Superbad", genre: "Comedy", stock: 4, rate: 3.9 },
          { _id: 9, title: "The Notebook", genre: "Romance", stock: 5, rate: 4.2 },
          { _id: 10, title: "Annabelle", genre: "Horror", stock: 3, rate: 3.5 },
          { _id: 11, title: "Avengers: Endgame", genre: "Action", stock: 9, rate: 4.8 },
          { _id: 12, title: "Shutter Island", genre: "Thriller", stock: 4, rate: 4.4 },
          { _id: 13, title: "3 Idiots", genre: "Comedy", stock: 6, rate: 4.9 },
          { _id: 14, title: "La La Land", genre: "Romance", stock: 2, rate: 4.3 },
          { _id: 15, title: "IT Chapter One", genre: "Horror", stock: 5, rate: 3.9 },
          { _id: 16, title: "John Wick", genre: "Action", stock: 7, rate: 4.5 },
          { _id: 17, title: "Gone Girl", genre: "Thriller", stock: 3, rate: 4.2 },
          { _id: 18, title: "Deadpool", genre: "Comedy", stock: 6, rate: 4.4 },
          { _id: 19, title: "A Walk to Remember", genre: "Romance", stock: 2, rate: 4.0 },
          { _id: 20, title: "A Quiet Place", genre: "Horror", stock: 4, rate: 4.3 }
        ];
        setFilteredMovies(fallback20Movies)
        setAllMoviesData(fallback20Movies)
        setLoading(false)

  },[])
  return (
    <div>
      <Navbar />
      <div className="row m-0">
        <div className="col-2 m-2">
          <Category allMoviesData={allMoviesData} setFilteredMovies={setFilteredMovies} filteredMovies={filteredMovies}setAllMoviesData = {setAllMoviesData} />
        </div>
        <div className="col-9 m-2">
          <div className="row w-50">
            <Search moviesdata={filteredMovies.length}  allMoviesData={allMoviesData} setFilteredMovies = {setFilteredMovies}  />
          </div>
          <div className="row col-9">
            <Table filteredMovies={filteredMovies} setFilteredMovies={setFilteredMovies} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;