import { useDispatch, useSelector } from "react-redux";
import ItemListDisplay from "./ItemListDisplay";
import { clearCart } from "../utils/slices/cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const clearItemHandler = () => {
    dispatch(clearCart());
  };
  return (
    <div className="text-center m-4 p-4">
      <h1 className="text-2xl font-bold">Cart</h1>
      <button
        className="m-2 p-2 bg-black text-white rounded-lg cursor-pointer"
        onClick={clearItemHandler}
      >
        Clear Cart
      </button>
      {!cartItems.length && (
        <h1>Your Cart is empty, Please add Items to the cart!</h1>
      )}
      <div className="w-6/12 m-auto">
        <ItemListDisplay itemCards={cartItems} />
      </div>
    </div>
  );
};

export default Cart;
