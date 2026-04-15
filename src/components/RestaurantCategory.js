import { useState } from "react";
import ItemList from "./ItemList";

const RestaurantCategory = ({ data, showItems, setShowIndex }) => {
  const handleClick = () => {
    // setShowItems(!showItems); /// first close iyyiuntadhi after we click it got opposed .
    setShowIndex();
  };

  return (
    <div>
      {}
      <div className=" font-semibold w-6/12 mx-auto my-4 shadow-lg bg-gray-100 p-4">
        <div
          className="flex justify-between cursor-pointer"
          onClick={handleClick}
        >
          <span>
            {data.title}({data.itemCards.length})
          </span>
          <span>🔽</span>
        </div>
        {showItems && <ItemList items={data.itemCards} />}
      </div>
      {}
    </div>
  );
};
export default RestaurantCategory;
