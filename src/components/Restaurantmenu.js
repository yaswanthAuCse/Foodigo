import useRestaurantMenu from "../utils/useRestaurantMenu";
import MenuShimmer from "./MenuShimmer";
import { useParams } from "react-router-dom";
const Restaurantmenu = () => {
  const { resid } = useParams();
  const { restaurant_data, items, loading } = useRestaurantMenu(resid);
  if (loading) return <MenuShimmer />;

  return (
    <div>
      <h1>{restaurant_data?.name}</h1>
      <h1>Menu</h1>
      <div>
        <ul>
          {items.map((item) => {
            const info = item.card.info;
            return (
              <li key={info.id}>
                {info.name} - Rs {info.defaultPrice / 100 || info.price / 100}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
export default Restaurantmenu;
