import Shimmer from "./Shimmer";
import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";

const RestaurantMenu = () => {
  const { resId } = useParams();

  const [showItemByIndex, setShowItemByIndex] = useState(null);

  const restaurantDetail = useRestaurantMenu(resId);

  if (restaurantDetail === null) return <Shimmer />;

  const { name } = restaurantDetail?.cards[2]?.card?.card?.info;
  const categories =
    restaurantDetail?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (singleCard) =>
        singleCard?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );

  return (
    <div className="text-center py-2 m-2">
      <h1 className="font-bold text-2xl">{name}</h1>
      {categories.map((category, index) => (
        <RestaurantCategory
          key={category.card.card.title}
          data={category.card.card}
          showItem={index === showItemByIndex}
          setShowItemByIndex={() =>
            showItemByIndex === index
              ? setShowItemByIndex(null)
              : setShowItemByIndex(index)
          }
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;
