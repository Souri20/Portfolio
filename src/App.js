import ProfileCard from "Components/Profile/Profile";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Home from "Components/Home/Home";
import MainPanel from "Components/MainPanel/MainPanel";
import { GlobalProvider } from "context/GlobalContext";

function App() {
  return (
    <div className="App">
      <GlobalProvider>
        <MainPanel />
      </GlobalProvider>
    </div>
  );
}

export default App;
