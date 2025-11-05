import {useState} from "react";
import "./counter.css";

export default function Counter(){
    const [count,setCount] = useState(0);

    return(
        <div id="counter-container">
            <p id="count-display">{count}</p>
            <button id="increase-btn" onClick={() => setCount(count+1)}>Increase</button>
            <button id="decrease-btn" onClick={() => setCount(count-1)}>Decrease</button>
            <button id="reset-btn" onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}