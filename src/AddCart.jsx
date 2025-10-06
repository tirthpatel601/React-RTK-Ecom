import { useSelector } from "react-redux";
import { Link } from "react-router";

const AddCart = () => {

const selecro =useSelector((state)=>state.cart.item);
console.log(selecro.length);


  return (
    <div className="cart">
      <Link to="cart" >
      <i className="fas fa-shopping-cart"></i>
      <img src="3081840.png" alt="" />
     <span>{selecro.length?selecro.length:0}</span>
     </Link>
    </div>
  );
};
export default AddCart;
