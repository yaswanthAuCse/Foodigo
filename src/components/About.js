import React from "react";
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
      </div>
    );
  }
}
export default About;
