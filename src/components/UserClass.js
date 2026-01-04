import React from "react";
import Shimmer from "./Shimmer";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      user: null,
    };
    //console.log(this.props.name + " Child constructor");
  }
  async componentDidMount() {
    //console.log(this.props.name + " Child componentDidMount");
    const data = await fetch(
      "https://api.github.com/users/" + this.props.username
    );
    const json = await data.json();
    console.log(json);
    this.setState({ user: json, count: 0 });
  }
  componentDidUpdate() {
    console.log(this.props.username + " componentDidUpdate");
  }

  render() {
    if (!this.state.user) {
      return <Shimmer />;
    }
    //console.log(this.props.name + " Child render");
    const { name, location, company, avatar_url } = this.state.user;
    return (
      <div className="p-4 m-4 bg-gray-200">
        <img src={avatar_url} className=" rounded-lg" />
        <h2 className="py-2 font-bold">Name : {name}</h2>
        <h3>Location {location}</h3>
        <h4>Company : {company}</h4>
        <h4>Count: this.state.count</h4>
        <button
          onClick={() => {
            this.setState({ count: this.state.count + 1 });
          }}
        >
          Count Increase
        </button>
      </div>
    );
  }
}

export default UserClass;
