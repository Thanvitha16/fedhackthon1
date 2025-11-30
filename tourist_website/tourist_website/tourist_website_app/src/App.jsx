import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Places from "./pages/Places";
import BookPlace from "./pages/BookPlace";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/places" element={<Places />} />
        <Route path="/book/:id" element={<BookPlace />} />
      </Routes>
    </BrowserRouter>
  );
}
