import { useRef } from "react";

function App() {
  const headingRef = useRef();

  const changeText = () => {
    headingRef.current.innerText = "Text Changed using useRef!";
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1 ref={headingRef}>Original Heading</h1>
      <button onClick={changeText}>Change Text</button>
    </div>
  );
}

export default App;
