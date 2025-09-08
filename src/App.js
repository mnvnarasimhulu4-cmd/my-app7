import './App.css';

function App() {
  return (
    <div className="App">
      <nav style={{
        backgroundcolor: '#282c34',
        padding:  '10px',
        display: 'flex',
        justifycontent: 'space-around',
        color: 'white'
      }}>
        <a href="#home" style={{ color: 'white' }}>Home</a>
        <a href="#about" style={{ color: 'white' }}>About</a>  
        <a href="#content" style={{ color: 'white' }}>Content</a> 
      </nav>
       
      <h1>Welcome to the Navbar page</h1>
    </div>
  );
}

export default App;
