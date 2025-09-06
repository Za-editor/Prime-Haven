
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../src/components/Layout/Layout";
import Home from "../src/pages/Home"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
        <Route index element={<Home/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
