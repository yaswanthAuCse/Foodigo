import { useState } from "react";
const User = ({ name, location }) => {
  const [count] = useState("0");
  return (
    <div className="User-function">
      <h2>count:{count}</h2>
      <h2>Name :{name} </h2>
      <h2>Location : {location}</h2>
      <h3>Contact : fineleg@49</h3>
    </div>
  );
};
export default User;
