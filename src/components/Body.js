import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import useRestaurant from "../utils/useRestaurant";

const Body = () => {
  let {
    filterRestaurants,
    listOfRestaurants,
    filterTopRated,
    searchRestaurants,
    displayAllRestaurants,
  } = useRestaurant();
  const [searchText, setSearchText] = useState("");
  const isOnline = useOnlineStatus();

  if (!isOnline) {
    return <h1>You are offline, Please check your connection</h1>;
  }

  if (listOfRestaurants.length <= 0) {
    return <Shimmer />;
  }

  return (
    <div id="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            searchRestaurants(searchText);
          }}
        >
          search
        </button>
        <button className="filter-btn" onClick={filterTopRated}>
          Top Rated Restaurant
        </button>
        <button
          className="filter-btn"
          onClick={() => {
            displayAllRestaurants();
          }}
        >
          All Restaurant
        </button>
      </div>
      <div className="res-container">
        {filterRestaurants.map((restaurant) => (
          <Link
            to={"/restaurant/" + restaurant.card.card.info.id}
            key={restaurant.card.card.info.id}
          >
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
