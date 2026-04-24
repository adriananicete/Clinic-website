import { Route, Routes } from "react-router";
import Doctors from "./pages/Doctors";
import Home from "./pages/Home";

function App() {
  return ( 
    
    <main className="w-full h-auto px-20">
      <Home />
<Doctors />
    </main>
   );
}

export default App;