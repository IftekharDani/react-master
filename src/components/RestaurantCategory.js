import { useState } from "react";
import ItemListDisplay from "./ItemListDisplay";

const RestaurantCategory = ({ data, showItem, setShowItemByIndex }) => {
  const handleClick = () => {
    setShowItemByIndex();
  };
  return (
    <div>
      <div className="w-6/12 bg-gray-50 shadow-lg p-4 mx-auto my-4">
        <div
          className="flex justify-between cursor-pointer"
          onClick={handleClick}
        >
          <span className="font-bold text-lg">
            {data.title} ({data.itemCards.length})
          </span>
          <span>{showItem ? "⬆️" : "⬇️"} </span>
        </div>

        {showItem && <ItemListDisplay itemCards={data.itemCards} />}
      </div>

      {/* <ItemList /> */}
    </div>
  );
};

export default RestaurantCategory;
