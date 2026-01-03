import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { useState, useEffect } from "react";
import { Link } from "react-router";
const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filterRestaurants, setFilterRestaurants] = useState([]);
  useEffect(() => {
    fetchData();
    const timer = setInterval(() => {
      console.log("MASTER REACT");
    }, 1000);

    return function () {
      console.log("Unmount");
      clearInterval(timer);
    };
  }, []);

  const fetchData = async () => {
    const apiData = await fetch(
      "https://www.swiggy.com/dapi/restaurants/search/v3?lat=23.2328001&lng=72.663899&str=Biryani&trackingId=undefined&submitAction=ENTER&queryUniqueId=dabc89fb-a1e7-648e-4586-4f6008a22451&selectedPLTab=RESTAURANT"
    );
    const json = await apiData.json();
    console.log(json);
    setListOfRestaurants(
      json?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards
    );
    setFilterRestaurants(
      json?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards
    );
  };

  const filterTopRated = () => {
    //State variable - Super powerful variable
    //Normal JS variable
    const filteredList = listOfRestaurants.filter(
      (restaurant) => restaurant.card.card.info.avgRating >= 4.5
    );
    setFilterRestaurants(filteredList);
  };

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
            console.log(searchText);
            const filteredList = listOfRestaurants.filter((restaurant) =>
              restaurant.card.card.info.name
                .toLowerCase()
                .includes(searchText.toLocaleLowerCase())
            );
            setFilterRestaurants(filteredList);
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
            setFilterRestaurants(listOfRestaurants);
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
