import './App.css'
import { useState } from 'react';

const api_key = import.meta.env.VITE_API_KEY;

function App() {

  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [selectBook, setSelectBook] = useState(null);

  const searchBook = async () => {
    if (!query.trim()) return;

    setError("");
    setBooks([]);

    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=12&key=${api_key}`
      )
      if (!res.ok) throw new Error("API Error")
      const data = await res.json();
      console.log(data);
      setBooks(data.items || [])
    } catch (err) {
      console.log(err);
      setError("Something went wrong!");
    }
  }

  return (
    <>
      <div className="app">
        {/* Headers */}
        <div className="hearders">
          <h1>Book Discovery</h1>
        </div>

        {/* Search */}
        <div className="search">
          <input
           type="text" 
           placeholder='Search books, authors, or topics...'
           value={query}
           onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={ searchBook }>Search</button>
        </div>

        {/* Books Grid */}
        {
          books.map((b) => {
            const info = b.volumeInfo;
            return(
              <div
                className='books-card'
                key={b.id}
                onClick={() => setSelectBook(info)}
              >
                <img src={info.imageLinks?.thumbnail} alt={info.title} />
                <div className='book-info'>
                  <h3>{info.title}</h3>
                  <p>{info.authors?.join(", ") || "Unknown Authon"}</p>
                </div>
              </div>
            )
          })
        }
      </div>

      {/* Expanded view */}
      {
        selectBook && (
          <div className='overlay'>
        <div className='modal'>
          <button className='close'>x</button>
        </div>
        <div className="mode-body">
          <img 
            src={selectBook.imageLinks?.thumbnail} 
            alt={selectBook.title} />
          <div className="details">
            <h2>{selectBook.title}</h2>
            <span>{selectBook.authors?.join(", ") || "Unknown Author"}</span>
            <p className="desc">{selectBook.description}</p>
          </div>
          <div className='meta'>
            <p>{selectBook.publishedDate || "N/A"}</p>
            <p>{selectBook.pageCount || "N/A"}</p>
          </div>
        </div>
      </div>
        )
      }

      
    </>
  )
}

export default App


