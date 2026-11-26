import Youtube from "./Youtube";   
function App() {
  const student = "Divyansh"
  //one layer can be opened only (if x then y wont work)
  return (
    <>
    <h1>My First vite date App and my name is {student} </h1>
    <h1>My second vite + react App</h1>
    <Youtube/>
    {/* following one e rule */}
    </>
  );
}
export default App;
