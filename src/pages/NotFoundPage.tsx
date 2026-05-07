import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="section" style={{ minHeight: "50vh" }}>
      <div className="container narrow center">
        <h1>Page not found</h1>
        <p>The page you requested does not exist.</p>
        <p>
          <Link className="btn btn-primary" to="/">
            Go home
          </Link>
        </p>
      </div>
    </section>
  );
}
