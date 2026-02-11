import React from "react";
import userclass1 from "./Userclass1";
class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log("childconstructor");
    this.state = {
      userInfo: {
        name: "dummy",
        location: "MountChilliad",
        avatar_url: " ",
        url: " ",
      },
    };
  }
  async componentDidMount() {
    const data = await fetch(
      "https://gist.githubusercontent.com/yaswanthAuCse/01629e97666c36ca774c821a828dd4f4/raw/ddeb8b1f377c6f932695779799e168e92678032b/gistfile1.txt",
    );
    const json = await data.json();
    console.log(json);
    debugger;
    this.setState({
      userInfo: json,
    });
  }
  componentDidUpdate() {
    console.log("didupdated");
  }
  render() {
    const { login, id, avatar_url, url } = this.state.userInfo;

    return (
      <div className="User-function">
        <img src={avatar_url} />
        <h2>Name : {login}</h2>
        <h2>Id : {id}</h2>
        <h3>Contact : {url}</h3>
      </div>
    );
  }
}
export default UserClass;
