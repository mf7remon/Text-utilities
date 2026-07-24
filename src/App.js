import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
// import About from './components/About'
import React, { useState } from 'react';
import Alert from './components/Alert';

// import{
//   BrowserRouter as Router,
//   Switch,
//   Route,
//   Link
// } from "react-router-dom";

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
      {/* <Router> */}
      <Navbar
        title="TextUtils"
        mode={mode}
        aboutText="About"
        toggleMode={toggleMode}
      />

      <Alert alert={alert} />

      <div className="container my-3">
        {/* <Switch>
          <Route exact path="/about">
            <About />
          </Route>

          <Route exact path="/"> */}
            <TextForm
              showAlert={showAlert}
              heading="Enter the text to analyse"
              mode={mode}
            />
          {/* </Route>
        </Switch> */}

        {/* <About/> */}
      </div>
      {/* </Router> */}
    </>
  );
}

export default App;