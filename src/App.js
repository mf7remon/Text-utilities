import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, { useState } from 'react';
import Alert from './components/Alert';

function App() {

  const [mode, setMode] = useState('light');
  const [alert,setAlert] = useState(null);

  const showAlert =(message, type)=>{
    setAlert({
      mgs:message,
      type: type
    })
    setTimeout(() => {
      setAlert(null)
    }, 2000);
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#022a52';
      showAlert("Dark Mode Is Enabled", "success")
    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode Is Enabled", "success")
    }
  }

  return (
    <>
      <Navbar
        title="TextUtils"
        mode={mode}
        aboutText="About TextUtils"
        toggleMode={toggleMode}
      />

      <Alert alert={alert} />

      <div className="container my-3">
        <TextForm
          showAlert={showAlert}
          heading="Enter the text to analyse"
          mode={mode}
        />
        {/* <About/> */}
      </div>
    </>
  );
}

export default App;