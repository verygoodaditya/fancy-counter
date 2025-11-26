// import { useState } from "react";

export default function Count({ count }) {
  // const [count, setCount] = useState(0);
  // let count = 5; this dosent work , cause it wont render

  // function handleClick() {
  // setCount(count + 1); // remember to put the increaing value in the brackets cause the setCount is function in itself
  // count = count + 1; yeah this wont work
  // }
  return <div className="count">{count}</div>;
}
