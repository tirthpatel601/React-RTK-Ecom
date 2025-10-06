import React from "react";
import Header from "./Header";
import "./App.css";
import Product from "./Product";
import {clearAllItem} from "./Redux/Slice";
import { useDispatch } from "react-redux";
import { BrowserRouter } from "react-router";
import { Routes } from "react-router";
import { Route } from "react-router";
import CartList from "./CartList";

function App() {

  
 const dispatch=useDispatch();
  return (
    <>
    <BrowserRouter>
      <Header />
      {/* <h1>React Redux Toolkit</h1>
      <a href="#"onClick={() => dispatch(clearAllItem())} className="btn">Clear Cart</a> */}
  
      <Routes>
        <Route path="/" element={<Product />}/>
             <Route path="/cart" element={<CartList />}/>
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
