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
    <div
      data-testid="restCard"
      className="p-4 m-4 w-[250px] rounded-lg bg-gray-100 hover:bg-gray-300"
    >
      <img
        className="rounded-lg"
        alt={props.resData.resName}
        src={CDN_URL + cloudinaryImageId}
      />
      <h3 className="py-3 font-bold text-lg">{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{costForTwoMessage}</h4>
      <h4>{avgRating} Stars</h4>
      <h4>{sla.deliveryTime} minutes</h4>
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (Props) => {
    return (
      <div>
        <label className="bg-black text-white m-2 p-2 rounded-lg absolute">
          Promoted
        </label>
        <RestaurantCard {...Props} />
      </div>
    );
  };
};

export default RestaurantCard;
