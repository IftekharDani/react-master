import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

const RestaurantMenu = () => {
  const [restaurantDetail, setRestaurantDetail] = useState(null);
  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=23.1266329&lng=72.6496184&restaurantId=92266&catalog_qa=undefined&submitAction=ENTER"
    );
    const json = await data.json();
    setRestaurantDetail(json?.data);
  };

  if (restaurantDetail === null) return <Shimmer />;

  const { name } = restaurantDetail?.cards[2]?.card?.card?.info;

  const { itemCards } =
    restaurantDetail?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]
      ?.card?.card;
  return (
    <div>
      <h1>{name}</h1>
      <h2>Menu</h2>
      <ul>
        {itemCards.map((item) => (
          <li key={item.card.info.id}>
            {item.card.info.name}: {item.card.info.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantMenu;
