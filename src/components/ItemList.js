import { CDN_URL } from "../utils/constants";
const ItemList = ({ items }) => {
  console.log(items);
  return (
    <div>
      {items.map((item) => (
        <div
          key={item.card.info.id}
          className="m-2 p-2 border-gray-300 border-b-2 text-left flex justify-between items-center"
        >
          {/* Left side: text */}
          <div className="w-3/4 pr-4">
            <div className="py-2">
              <span className="font-semibold">{item.card.info.name}</span>
              <span className="ml-2 text-gray-700">
                - ₹{" "}
                {item.card.info.price / 100 ||
                  item.card.info.defaultPrice / 100}
              </span>
            </div>
            <p className="text-xs text-gray-500">
              {item.card.info.description}
            </p>
          </div>

          {/* Right side: smaller image */}
          <div className="w-20">
            <img
              src={CDN_URL + item.card.info.imageId}
              alt={item.card.info.name}
              className="w-20 h-20 object-cover rounded-md shadow-sm"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
