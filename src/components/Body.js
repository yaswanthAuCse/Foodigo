import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
const Body = () => {
  const [List, setList] = useState([]);
  const [searchList, setSearchList] = useState("");
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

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

    console.log(json);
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

  return (
    <div className="body">
      <div className="filter_btn">
        <div className="ftr-cont">
          <input
            className="ipBox"
            type="text"
            value={searchList}
            placeholder="enter text"
            onChange={(e) => {
              setSearchList(e.target.value);
            }}
          ></input>
          <button
            className="search-btn"
            onClick={() => {
              //filter Logic Rayali
              const searchedList = List.filter((res) =>
                res.info?.name
                  ?.toLowerCase()
                  .includes(searchList.toLowerCase()),
              );
              setFilteredRestaurants(searchedList);
            }}
          >
            search
          </button>
        </div>
        <button onClick={filtered}>Filter List</button>
      </div>
      <div className="resCardContainer">
        {filteredRestaurants.map((item) => {
          return (
            <Link key={item.info.id} to={"/restaurants/" + item.info.id}>
              <RestaurantCard resData={item} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};
export default Body;
