import { useLocation } from "react-router-dom";

export default function Hello(props) {
  const urlstring = new URLSearchParams(useLocation().search);
  const name = urlstring.get("name");
  const surname = urlstring.get("surname");

  return (
    <>
      <h1>Hello {name} {surname}</h1>
    </>
  );
}
