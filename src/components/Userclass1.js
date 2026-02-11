import React from "react";
class Userclass1 extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      count1: 0,
    };
  }
  render() {
    return (
      <div>
        <h1>count:{this.state.count}</h1>
        <h1>count:{this.state.count1}</h1>
        <button
          onClick={() => {
            this.setState({
              count: this.state.count + 1,
              count1: this.state.count1 + 2,
            });
          }}
        >
          inc
        </button>
      </div>
    );
  }
}
export default Userclass1;
