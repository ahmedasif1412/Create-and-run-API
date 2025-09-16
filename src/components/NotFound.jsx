import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const Navigate = useNavigate();

  return (
    <div>
      <h1>404 | Page Not Found</h1>
      <br />
      <button onClick={() => Navigate("/")}>Go to Homepage</button>
    </div>
  );
};

export default NotFound;
