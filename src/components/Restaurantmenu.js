import useRestaurantMenu from "../utils/useRestaurantMenu";
import MenuShimmer from "./MenuShimmer";
import { useParams } from "react-router-dom";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";
const Restaurantmenu = () => {
  const { resid } = useParams();

  const [showIndex, setShowIndex] = useState(null);

  const { restaurant_data, items, loading } = useRestaurantMenu(resid);
  if (loading) return <MenuShimmer />;

  const catagories = items.filter(
    (c) =>
      c.card?.card?.["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
  );
  //console.log(catagories);

  return (
    <div className="text-center">
      <h1 className="font-bold text-2xl my-6">{restaurant_data?.name}</h1>
      <p className="font-bold">
        {restaurant_data?.cuisines.join(" ,")} - Rs.{" "}
        {restaurant_data?.costForTwo / 100} For Two
      </p>
      {/* Accordiann
       */}
      {catagories.map((category, index) => (
        <RestaurantCategory
          key={category.card?.card?.title}
          data={category.card?.card}
          showItems={index === showIndex ? true : false}
          setShowIndex={() => setShowIndex(index)}
        />
      ))}
    </div>
  );
};
export default Restaurantmenu;
