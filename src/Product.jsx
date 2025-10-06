import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./Redux/Slice";
import { clearItem } from "./Redux/Slice";
import { useEffect } from "react";
import { fetchProduct } from "./Redux/productslice";

const Product = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProduct());
  }, []);

  const proselector = useSelector((state) => state.products.items);
  console.log(proselector);

  
const selecro =useSelector((state)=>state.cart.item);
console.log(selecro.length);

  return (
    <div className="grid">
      {
      proselector.length && proselector.map((item, index) => (
          <div className="cart1" key={index}> 
          <img src={item.thumbnail} alt="" width="20px" />
          <div className="content">
             <div className="title"> Title : {item.title}</div>
             <div className="brand">Brand : {item.brand}</div>
             <div className="price"> Price: {item.price}</div>
             <div className="rating"> Rating : {item.rating}</div>
             <div className="category">Category : {item.category}</div>
             <div className="discountPercentage">DiscountPercentage :{item.discountPercentage}</div>
             <div className="me">
              {
                selecro.find(selecro=>selecro.id===item.id)?
               <button onClick={()=>dispatch(clearItem(item))} className="btn-dis">Remove From Cart</button>
               :
                <button onClick={()=>dispatch(addItem(item))} className="btn">Add To Cart</button>
              
              }
            
             </div>
          </div>
          </div>
        ))}
    </div>
  );
};
export default Product;
