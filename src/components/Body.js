import RestaurantCard, { HigherOrderCommponent } from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import userContext from "../utils/userContext";
import { useContext } from "react";

const Body = () => {
  const onlineStatus = useOnlineStatus();
  const [List, setList] = useState([]);
  const [searchList, setSearchList] = useState("");
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const VegRestaurantHigherOrderCard = HigherOrderCommponent(RestaurantCard);

  const { setUserName, loggedInUser } = useContext(userContext);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://foodfire.onrender.com/api/restaurants?lat=21.1702401&lng=72.83106070000001&page_type=DESKTOP_WEB_LISTING",
    );
    const json = await data.json();
    const res_info =
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;

    setList(res_info);
    setFilteredRestaurants(res_info);
  };

  const filtered = () => {
    const fList = List.filter((res) => res.info.avgRating > 4.5);
    setFilteredRestaurants(fList);
  };

  if (List.length === 0) {
    return <Shimmer />;
  }

  if (onlineStatus === false)
    return (
      <h1 className="text-center text-red-500 mt-10 text-lg">
        OOPS Looks Like you're offline!, please check your Internet
      </h1>
    );

  return (
    <div className="body min-h-screen bg-gray-50 p-4">
      <div className="filter_btn flex items-center gap-4 p-4 bg-white rounded-lg shadow-md mb-6">
        <div className="flex items-center gap-3">
          <input
            className="border border-gray-400 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-green-400"
            type="text"
            value={searchList}
            placeholder="enter text"
            onChange={(e) => {
              setSearchList(e.target.value);
            }}
          />

          <button
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition duration-200"
            onClick={() => {
              const searchedList = List.filter((res) =>
                res.info?.name
                  ?.toLowerCase()
                  .includes(searchList.toLowerCase()),
              );
              setFilteredRestaurants(searchedList);
            }}
          >
            Search
          </button>
        </div>

        <div>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-200"
            onClick={filtered}
          >
            Top Rated Restaurants
          </button>
        </div>

        <div>
          <label>UserName: </label>
          <input
            className="border border-black"
            value={loggedInUser}
            onChange={(e) => {
              setUserName(e.target.value);
            }}
          />
        </div>
      </div>

      <div className="resCardContainer flex flex-wrap gap-3 justify-center-safe">
        {filteredRestaurants.map((item) => {
          return (
            <Link key={item.info.id} to={"/restaurants/" + item.info.id}>
              {item.info.veg ? (
                <VegRestaurantHigherOrderCard resData={item} />
              ) : (
                <RestaurantCard resData={item} />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;
