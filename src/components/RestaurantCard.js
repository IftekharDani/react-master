import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  const { info } = props.resData.card.card;
  const {
    name,
    cloudinaryImageId,
    cuisines,
    costForTwoMessage,
    avgRating,
    sla,
  } = info;
  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        className="res-logo"
        alt={props.resData.resName}
        src={CDN_URL + cloudinaryImageId}
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{costForTwoMessage}</h4>
      <h4>{avgRating} Stars</h4>
      <h4>{sla.deliveryTime} minutes</h4>
    </div>
  );
};

export default RestaurantCard;
