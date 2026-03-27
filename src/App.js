import {useState,useEffect } from "react";
function App(){
  const [count,setCount] = useState(() => {
 return Number(localStorage.getItem("tasbeehcount")) || 0;
  });
  //count save in localstorage
  useEffect(() =>{
    localStorage.setItem("tasbeehcount", count);
  },[count]);
  //count button function
  const handleCount = () =>{
    setCount(count +1);
  };
  //reset button function
  const handlereset = () =>{
    setCount(0);
  };

  return(
    <div
    style={{ 
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "white",
      textAlign: "center",
      display: "flex",
      paddingTop: "100px",
      fontFamily: "sans-serif",
      height: "100vh",
      
      
    }}
    
    >
      <h1 style={{fontSize: "2rem", marginBottom: "40px"}}> 🕌 Tasbeeh Counter        
      </h1>
      <h2 style={{ fontSize: "4rem", marginBottom: "30px"}}>
        {count}
        </h2>
        <div>
        <button 
        onClick={handleCount}
        style={{
          backgroundColor: "green",
          color: "white",
          marginRight: "20px",
          borderRadius: "10px",
          cursor: "pointer",
          padding: "10px 30px",
          border: "none",
          fontSize: "1.5rem",
        }}>
          count
          </button>
          
          <button 
          onClick={handlereset}
          style={{
           backgroundColor: "red",
           color:"white",
           borderRadius: "10px",
           cursor: "pointer",
           padding: "10px 30px",
           fontSize: "1.5rem",
           border: "none",

          }}>
            Reset
            </button>
            </div>
</div>
    
  );
}
export default App;