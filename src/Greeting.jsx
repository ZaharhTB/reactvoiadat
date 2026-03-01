import React from "react";

function Greeting(props) {
  const { age, name } = props;
  return (
    <h2>
      Xin Chao: {name} - {age}
    </h2>
  );
}

export default Greeting;
