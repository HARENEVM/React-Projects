import { useState } from "react";
import "./App.css";
function App(){
  const [score,setScore]=useState(20);
  const [msg,setMsg]=useState("Start guessing...");
  const [guess,setGuess]=useState("");
  const [display,setDisplay]=useState("?");
  const [high,setHigh]=useState(0);
  const [bgcolor,setBgcolor]=useState("#222");
  const [random,setRandom]=useState(
    Math.trunc(Math.random() * 20) + 1
  );
  const handleCheck=()=>{
      let val=Number(guess);
      if(!val){
        setMsg("No Number");
      }
      else if (val<random){
        if(score>1){
          setMsg("too Low");
          setScore(score - 1);
        }
        else{
          setMsg("You Lost The Game");
          setScore(0);
        }
      }
      else if(val>random){
      if(score>1){
          setMsg("too High");
          setScore(score - 1);
        }
        else{
          setMsg("You Lost The Game");
          setScore(0);
        }
      }
      else{
        setMsg("number found");
        setDisplay(random);
        setBgcolor("green");
        if(score>high){
          setHigh(score);
        }
      }
  };
  const handleAgain = () => {
  setScore(20);
  setMsg("Start guessing...");
  setGuess("");
  setDisplay("?");
  setBgcolor("#222");
  setRandom(Math.trunc(Math.random() * 20) + 1);
};
  return (
    <div style={{backgroundColor:bgcolor}}>
     <header>
      <h1>Guess My Number!</h1>
      <p class="between">(Between 1 and 20)</p>
      <button class="btn again" onClick={handleAgain}>Again!</button>
      <div class="number">{display}</div>
    </header>
    <main>
      <section class="left">
        <input type="number" class="guess" value={guess} onChange={(e)=>setGuess(e.target.value)}/>
        <button class="btn check" onClick={handleCheck}>Check!</button>
      </section>
      <section class="right">
        <p class="message">{msg}</p>     
        <p class="label-score">💯 Score: <span class="score">{score}</span></p>
        <p class="label-highscore">
          🥇 Highscore: <span class="highscore">{high}</span>
        </p>
      </section>
    </main>
    </div>
  );
};
export default App;