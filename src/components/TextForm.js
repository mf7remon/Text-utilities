import React, { useState } from "react";

export default function TextForm(props) {

  const [text, setText] = useState("");

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Text is Uppercased","success")
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Text is Lowercased","success")
  };

  const handleClClick = () => {
    setText("");
    props.showAlert("Text is cleard","success")
  };

  const handleCpyClick = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Text is Coppied","success")
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extra Space is Removed","success")
  };

  const speak = () => {
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    window.speechSynthesis.speak(msg);
    props.showAlert("Speaking","success")
  };
  const paste = async() => {
    try {
      let pasteText = await navigator.clipboard.readText();
      setText(text + pasteText);
      props.showAlert("Text is Pasted","success")
    } 
    catch(error) {
      console.log("Paste failed", error);
    }
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      <div
        className="container"
        style={{ color: props.mode === "dark" ? "white" : "black" }}
      >

        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            id="myBox"
            value={text}
            onChange={handleOnChange}
            rows="8"
            style={{
              backgroundColor: props.mode === "dark" ? "#284d71" : "white",
              color: props.mode === "dark" ? "white" : "black"
            }}
          ></textarea>
        </div>

        <button className="btn btn-success mx-1 my-2" onClick={handleUpClick}>
          Convert to Uppercase
        </button>

        <button className="btn btn-success mx-1 my-1" onClick={handleClClick}>
          Clear
        </button>

        <button className="btn btn-success mx-1 my-1" onClick={handleLoClick}>
          Convert to Lowercase
        </button>

        <button className="btn btn-success mx-1 my-1" onClick={handleCpyClick}>
          Copy Text
        </button>

        <button className="btn btn-success mx-1 my-1" onClick={handleExtraSpaces}>
          Handle Spaces
        </button>

        <button className="btn btn-success mx-1 my-1" onClick={speak}>
          Speak
        </button>
        <button className="btn btn-success mx-1 my-1" onClick={paste}>
          Paste
        </button>
      </div>

      <div
        className="container my-3"
        style={{ color: props.mode === "dark" ? "white" : "black" }}
      >

        <h2>Your text summary</h2>

        <p>
          {text.trim() === "" ? 0 : text.split("\n").length} lines,{" "}
          {text.split(/[.!?]+/).filter(sentence => sentence.trim() !== "").length} sentences,{" "}
          {text.trim() === "" ? 0 : text.trim().split(/\s+/).length} words,{" "}
          {text.length} characters,{" "}
          {0.008 * (text.trim() === "" ? 0 : text.trim().split(/\s+/).length)} Minutes read
        </p>

        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </>
  );
}