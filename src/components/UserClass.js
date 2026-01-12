import React from "react";
import Shimmer from "./Shimmer";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
    };
  }
  async componentDidMount() {
    //console.log(this.props.name + " Child componentDidMount");
    const data = await fetch(
      "https://api.github.com/users/" + this.props.username
    );
    const json = await data.json();
    this.setState({ user: json });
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
      </div>
    );
  }
}

export default UserClass;
