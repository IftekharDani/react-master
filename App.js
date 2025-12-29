import React from "react";
import ReactDOM from "react-dom/client";

const jsxHeading = <h1 id="heading">React master using JSX react element</h1>;

const elem = <span> React element</span>;

//React functional component
const HeadingComponent = () => (
  <div id="container">
    <h1 className="heading" id="heading">
      Master react functional component
    </h1>
  </div>
);

const Comp = () => (
  <h1 className="heading">
    Master React using JSX
    {HeadingComponent()}
    <HeadingComponent />
  </h1>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Comp />);
