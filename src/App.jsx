import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
function App() {
  return (
    <>
      <Navbar></Navbar>
      <div className="p-5">
        <Home></Home>
      </div>
    </>
  );
}

export default App;
