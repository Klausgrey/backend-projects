import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="center">
      <div>
        <h1>Not on the register</h1>
        <p>There’s no page at this address. It may have moved, or the link was mistyped.</p>
        <Link className="btn btn-primary" to="/">Back to the start</Link>
      </div>
    </div>
  );
}
