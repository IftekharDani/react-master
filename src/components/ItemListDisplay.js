import { CDN_URL } from "../utils/constants";
import { addItem } from "../utils/slices/cartSlice";
import { useDispatch } from "react-redux";

const ItemListDisplay = ({ itemCards }) => {
  const dispatch = useDispatch();
  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };
  return (
    <div>
      {itemCards.map((item) => (
        <div
          key={item.card.info.id}
          data-testid="cardItems"
          className="p-2 m-2 text-left border-b-4 border-gray-200 flex justify-between"
        >
          <div className="w-9/12">
            <div className="py-2">
              <span>{item.card.info.category}</span>
              <span> - ₹ {item.card.info.price / 100}</span>
            </div>

            <p className="text-xs">{item.card.info.description}</p>
          </div>
          <div className="w-3/12 p-4">
            <div className="absolute">
              <button
                className="p-2 mx-2 bg-black text-white shadow-lg rounded-lg cursor-pointer"
                onClick={() => handleAddItem(item)}
              >
                Add +
              </button>
            </div>
            <img src={CDN_URL + item.card.info.imageId} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemListDisplay;
