import Header from "./components/Header";
import Login from "./components/Login";
import MoviesList from "./MoviesList";

function App() {
  return (
    <div className="App">
      <Header appName = "CinemaApp"/> 
      <MoviesList />
      <Login />
    </div>
  );
}
export default App;

/* "rfc" atajo de... ↓↓
import React from 'react'

export default function App() {
  return (
    <div>App</div>
  )
} */
