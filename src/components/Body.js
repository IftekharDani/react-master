import RestaurantCard from "./RestaurantCard";
import { useState } from "react";

import { resultList } from "../utils/mockData";

const filterTopRated = () => {
  //State variable - Super powerful variable
  //Normal JS variable
  const filteredList = listOfRestaurants.filter(
    (restaurant) => restaurant.card.card.info.avgRating >= 4
  );
  setListOfRestaurants(filteredList);
};

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState(resultList);
  return (
    <div id="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (restaurant) => restaurant.card.card.info.avgRating >= 4
            );
            setListOfRestaurants(filteredList);
          }}
        >
          Top Rated Restaurant
        </button>
      </div>
      <div className="res-container">
        {listOfRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.card.card.info.id}
            resData={restaurant}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;
