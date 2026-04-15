import React from "react";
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
    const data = await fetch("https://api.github.com/users/yaswanthAuCse");
    const json = await data.json();
    console.log(json);
    this.setState({
      userInfo: json,
    });
  }
  componentDidUpdate() {
    console.log("didupdated");
  }
  render() {
    const { name, id, avatar_url, url } = this.state.userInfo;

    return (
      <div className="User-function">
        <img src={avatar_url} />
        <h2>Name : {name}</h2>
        <h2>Id : {id}</h2>
        <h3>Contact : {url}</h3>
      </div>
    );
  }
}
export default UserClass;
