import React from "react";
import Userclass1 from "./Userclass1";
import UserClass from "./UserClass";
class About extends React.Component {
  constructor(props) {
    super(props);
    console.log("parent-constructor");
  }
  componentDidMount() {
    console.log("parentMount");
  }

  render() {
    return (
      <div>
        <h1>About us</h1>
        <UserClass name="Yaswanth" location="sklm" />
        <Userclass1 />
      </div>
    );
  }
}
export default About;
