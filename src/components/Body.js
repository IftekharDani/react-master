import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { useState, useContext } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import useRestaurant from "../utils/useRestaurant";
import UserContext from "../utils/UserContext";

const Body = () => {
  const { loggedInUser, setUserName } = useContext(UserContext);
  let {
    filterRestaurants,
    listOfRestaurants,
    filterTopRated,
    searchRestaurants,
    displayAllRestaurants,
  } = useRestaurant();
  const [searchText, setSearchText] = useState("");
  const isOnline = useOnlineStatus();
  const PromotedRestaurantCard = withPromotedLabel(RestaurantCard);
  if (!isOnline) {
    return <h1>You are offline, Please check your connection</h1>;
  }

  console.log(`Body listOfRestaurants data ======`, listOfRestaurants);

  if (listOfRestaurants.length <= 0) {
    console.log(`Shimmer`, listOfRestaurants);
    return <Shimmer />;
  }

  return (
    <div className="body">
      <div className="filter flex items-center">
        <div className="search m-4 p-4">
          <input
            type="text"
            className="border border-solid border-black"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="px-4 py-2 m-4 bg-green-100 rounded-lg cursor-pointer"
            onClick={() => {
              searchRestaurants(searchText);
            }}
          >
            search
          </button>
        </div>
        <div className="m-2">
          <button
            className="px-4 py-2 bg-gray-50 rounded-lg cursor-pointer"
            onClick={filterTopRated}
          >
            Top Rated Restaurant
          </button>
        </div>
        <div className="m-2">
          <button
            className="px-4 py-2 bg-gray-50 rounded-lg cursor-pointer"
            onClick={() => {
              displayAllRestaurants();
            }}
          >
            All Restaurant
          </button>
        </div>
        <div className="m-2">
          <label>User Name : </label>
          <input
            value={loggedInUser}
            onChange={(e) => setUserName(e.target.value)}
            className="px-4 py-2 border border-black"
          />
        </div>
      </div>
      <div className="flex flex-wrap">
        {filterRestaurants.map((restaurant) => (
          <Link
            to={"/restaurant/" + restaurant.card.card.info.id}
            key={restaurant.card.card.info.id}
          >
            {restaurant.card.card.info.avgRatingString > 4.5 ? (
              <PromotedRestaurantCard resData={restaurant} />
            ) : (
              <RestaurantCard resData={restaurant} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
