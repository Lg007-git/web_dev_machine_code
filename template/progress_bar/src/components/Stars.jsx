import { useState } from "react";

export default function Stars({ Starcount = 5 }) {
  const [starvalue, setStarvalue] = useState();
  const [hovervalue, setHovervalue] = useState();

  console.log(starvalue);
  console.log(hovervalue);
  return (
    <div className="container">
      Stars
      <br />
      {new Array(Starcount).fill(0).map((value, index) => {
        return (
          <span
            key={index}
            className={index < starvalue || index < hovervalue ? "gold" : "red"}
            onClick={() => setStarvalue(index + 1)}
            onMouseEnter={() => setHovervalue(index + 1)}
          >
            &#9733;
          </span>
        );
      })}
    </div>
  );
}
