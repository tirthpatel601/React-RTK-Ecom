import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAllItem, clearItem } from "./Redux/Slice";
import { useNavigate } from "react-router";

function CartList() {
  const cartselector = useSelector((state) => state.cart.item);
  console.log(cartselector);
  const [cartItem, setCartItem] = useState(cartselector);


   useEffect(()=>{
    setCartItem(cartselector)
   },[cartselector])


  const dispatch =useDispatch()
  const navigate=useNavigate()

  const manageQuntity = (id, q) => {
    let quntity = parseInt(q) > 1 ? parseInt(q) : 1;
    const cartTeamItem = cartselector.map((item) => {
      return item.id == id ? 
      { ...item, quntity } : item;
    });

    setCartItem(cartTeamItem);
  };

 const handleOrder=()=>{
  localStorage.clear();
  dispatch(clearAllItem());
  alert("Order Placed");
  navigate("/");
 }

  return (
    <>
      {/* <h1>Cart Item List </h1> */}
      <div className="caet-container">
        <div className="header">
          <h2>Your Cart Item</h2>
          <span>{cartItem.length} Items</span>
        </div>
        {cartItem.length > 0
          ? cartItem.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="item-info">
                  <img src={item.thumbnail} alt="" />
                  <div className="item-details">
                    <h4>Title : {item.title}</h4>
                    <h4>Brand : {item.brand}</h4>
                  </div>
                </div>
                <div className="item-action">
                  <div className="cart-in">
                    <input
                      className="hello"
                      onChange={(e) => manageQuntity(item.id, e.target.value)}
                      value={item.quntity ? item.quntity : 1}
                      type="number"
                      name=""
                      id=""
                      placeholder="Enter Quantity"
                    />
                    <div>
                      <span className="price">
                        Price :{" "}
                        {(item.quntity
                          ? item.price * item.quntity
                          : item.price
                        ).toFixed(2)}
                      </span>
                      <button onClick={()=>dispatch(clearItem(item))} className="btn"> Remove</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          : null}

        <div className="cart-footer">
          Total :{" "}
          {cartItem
            .reduce(
              (sum, item) =>
                item.quntity
                  ? sum + item.price * item.quntity
                  : sum + item.price,
              0
            )
            .toFixed(2)}
        </div>
        <button className="btn"  onClick={handleOrder} >Place Order</button>
      </div>
    </>
  );
}

export default CartList;
