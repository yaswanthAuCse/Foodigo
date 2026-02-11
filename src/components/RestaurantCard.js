import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  const { resData } = props;
  const { name, cuisines, costForTwo, avgRating } = resData?.info;
  const info = resData.info;
  return (
    <div className="rescard">
      <img
        className="resCardImg"
        src={CDN_URL + info.cloudinaryImageId}
        alt="resImg"
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h5>{costForTwo}</h5>
      <h5>{avgRating}</h5>
    </div>
  );
};

export default RestaurantCard;
