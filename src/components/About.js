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
        <h1>About Us</h1>
        <h2>This is website for master react</h2>
        <UserClass username="akshaymarch7" />
        <UserClass username="IftekharDani" />
      </div>
    );
  }
}

export default About;
