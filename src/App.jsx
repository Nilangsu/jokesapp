import { useState, useEffect } from 'react'
import './App.css'
import jokesIcon from './assets/jokesIcon.png'

function App() {
  const [joke, setJoke] = useState([]);
  const [status, setStatus] = useState('idle');
  const [page, setPage] = useState(getRandomPage);

  function getRandomPage() {
    return Math.floor(Math.random() * 147) + 1;
  }

  function randomPage() {
    setPage(getRandomPage());
  }
  
  const loadJoke = async () => {
    const url = `https://api.freeapi.app/api/v1/public/randomjokes?page=${page}`;
    const options = {method: 'GET', headers: {accept: 'application/json'}};

    try {
      setStatus("loading");

      const response = await fetch(url, options);
      const data = await response.json();
      
      if (data?.data?.data) {
        setJoke(data.data.data)
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.log(error);
      setStatus("error");
    }
  };

  useEffect(() => {
    loadJoke();
  }, [page]);

  if (status === "loading") {
    return <p style={{ textAlign: "center" }}>Loading joke...</p>;
  }

  

  return (
    <div className="app-shell">
      <div className="hero">
        <div className='hero-top'>
          <img src={jokesIcon}/>
          <h2>Random Jokes</h2>
        </div>
        <h3>A little humor for your day:</h3>
      </div>

      <div className="card-grid">
        {joke.map((item,index) => (
          <div className="card" key={index}>
            <div className='singleJoke'>
              <p>{item.content}</p>
              {item.category && <p>Category: {item.category}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="Refresh">
        <button onClick={randomPage}>Refresh Jokes</button>
      </div>
      
    </div>
  )
}

export default App
