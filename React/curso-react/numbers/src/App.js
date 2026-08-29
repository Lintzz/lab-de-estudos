import { useState } from "react";


function App( ) {
  const [number, setNumber] = useState(0)

  const fruits = ["maca","banana", "laranja"]

  return (
    <>
      <div>
        {fruits.map((fruit) => (
          <p key={fruit}>{fruit}</p>
        ))}
      </div>

      <h1> {number}</h1>


      <h2 className={number >= 0 ? "green" : "red"}>
        {number >= 0 ? "Positivo" : "Negativo"}
      </h2>

      <input 
        type="number" 
        value={number} 
        onChange={({target}) => setNumber(parseInt(target.value))}
      />

      {/* {tabuada} */}

      <ul>
        {Array.from({length: 11}).map((_, i) => (
          <li key={i}>
            {number} x {i} = {number * i}
          </li>
        ))}
      </ul>
          
    </>
  );
}

export default App;
