import User from "./User";
import UserClass from "./UserClass";
import { Component } from "react";
class About extends Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    console.log("Parent componentDidMount");
  }
  componentDidUpdate() {
    console.log("Parent componentDidUpdate");
  }

  componentWillUnmount() {
    console.log("Parent componentWillUnmount");
  }

  render() {
    return (
      <div>
        <h1 className="py-2 text-lg font-bold">About Us</h1>
        <h2 className="py-2 text-lg font-bold">
          This is website for master react
        </h2>
        <div className="flex flex-wrap">
          <UserClass username="akshaymarch7" />
          <UserClass username="IftekharDani" />
        </div>
      </div>
    );
  }
}

export default About;
