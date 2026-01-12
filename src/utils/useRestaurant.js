import { useEffect, useState } from "react";
import { REST_URL } from "./constants";

const useRestaurant = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filterRestaurants, setFilterRestaurants] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(REST_URL);
    const json = await data.json();
    setListOfRestaurants(
      json?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards
    );
    setFilterRestaurants(
      json?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards
    );
    console.log(`useRestaurant data ======`);
    console.log(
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

  const searchRestaurants = (searchText) => {
    const filteredList = listOfRestaurants.filter((restaurant) =>
      restaurant.card.card.info.name
        .toLowerCase()
        .includes(searchText.toLocaleLowerCase())
    );
    setFilterRestaurants(filteredList);
  };

  const displayAllRestaurants = () => {
    setFilterRestaurants(listOfRestaurants);
  };
  return {
    listOfRestaurants,
    filterRestaurants,
    filterTopRated,
    searchRestaurants,
    displayAllRestaurants,
  };
};

export default useRestaurant;
