import { useState, useEffect } from "react";
import { MENU_URL } from "./constants";
const useRestaurantMenu = (resid) => {
  const [restaurant_data, setRestaurant_data] = useState(null);
  const [loading, setloading] = useState(true);
  const [items, setitems] = useState([]);

  useEffect(() => {
    fetchmenu();
  }, [resid]);

  const fetchmenu = async () => {
    try {
      const data = await fetch(MENU_URL + resid);
      const json = await data.json();
      console.log(json);

      const restaurant_info = json.data?.cards?.find((c) => c.card?.card?.info)
        ?.card?.card?.info;

      const itemcards = json.data?.cards
        ?.find((c) => c.groupedCard)
        ?.groupedCard?.cardGroupMap?.REGULAR?.cards?.find(
          (c) => c.card?.card?.itemCards,
        )?.card?.card?.itemCards;

      setRestaurant_data(restaurant_info);
      setitems(itemcards || []);
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  return { restaurant_data, items, loading };
};
export default useRestaurantMenu;
