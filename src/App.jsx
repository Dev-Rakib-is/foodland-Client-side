import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Rootlayout from "./layouts/Rootlayout";
import Recipes from "./pages/Recipes";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import About from "./pages/About";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Rootlayout />}>
          <Route path="/" element={<Home />}/>
          <Route path="/recipes" element={<Recipes/>}/>
          <Route path="/blog" element={<Blog/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/about" element={<About/>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
