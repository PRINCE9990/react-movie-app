import { useState } from "react"

function Table({filteredMovies,setFilteredMovies}){

const[firstpage,setCurrentpage] = useState(1)
const moviesperpage = 5
const lastindex = firstpage*moviesperpage;
const firstindex = lastindex-moviesperpage;
const currentmovies = filteredMovies.slice(firstindex,lastindex);
const totalpages = Math.ceil(filteredMovies.length / moviesperpage);
const pagesshown = []
for(let i= 1;i<=totalpages;i++){
  pagesshown.push(i)
}

    return(
      <div>
        <table className="table">
  <thead>
    <tr>
      <th scope="col">Title</th>
      <th scope="col">Genre</th>
      <th scope="col">Stock</th>
      <th scope="col">Rate</th>
      <th scope="col"></th>
      <th scope="col"></th>
    </tr>
  </thead>
  <tbody>
     {currentmovies.map((el)=>(
      <tr key={el._id} >
        <td>{el.title}</td>
        <td>{el.genre}</td>
        <td>{el.stock}</td>
        <td>{el.rate}</td>
        <td><button key={el} type="button" className="btn btn-danger" onClick={()=>setFilteredMovies(filteredMovies.filter((movies)=>( movies !==el)))}>Delete</button></td>
      </tr>
     ))}
  </tbody>
</table>
  <nav aria-label="Page navigation example">
  <ul className="pagination">
    <li className="page-item"><a className="page-link" href="#" onClick={()=>(setCurrentpage(firstpage-1))}>Previous</a></li>
    {pagesshown.map((el)=>(
      <li key={el} className="page-item" onClick={()=>(setCurrentpage(el))}><a className="page-link" href="#">{el}</a></li>
    ))}
    <li className="page-item"><a className="page-link" onClick={()=>(setCurrentpage(firstpage+1))} href="#">Next</a></li>
  </ul>
</nav>
 </div>   
 )
}
export default Table 