import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import userContext from "../utils/userContext";

const RestaurantCard = (props) => {
  const { loggedInUser } = useContext(userContext);
  const { resData } = props;
  const { name, cuisines, costForTwo, avgRating } = resData?.info;
  const info = resData.info;

  return (
    <div className="w-[250px] bg-gray-100 p-4 rounded-lg transition duration-200 hover:scale-105 hover:bg-gray-200 cursor-pointer">
      <img
        className="w-full h-40 object-cover rounded-md"
        src={CDN_URL + info.cloudinaryImageId}
        alt="resImg"
      />

      <h3 className="font-semibold mt-2">{name}</h3>

      <h4 className="text-sm text-gray-700">{cuisines.join(", ")}</h4>

      <div className="flex justify-between mt-2 text-sm">
        <span>{costForTwo}</span>
        <span>{avgRating} ⭐</span>
      </div>
    </div>
  );
};

export const HigherOrderCommponent = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="relative">
        <label className="absolute bg-green-500 text-white m-2 p-2 rounded-lg">
          veg
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
