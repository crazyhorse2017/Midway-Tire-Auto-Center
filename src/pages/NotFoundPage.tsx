import { Link, useLocation } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <main className="page-main">
      <Seo title="Page not found | Midway Tire & Auto Center" description="This page could not be found." noIndex path={pathname} />
      <div className="site-container page-content">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="page-lead">The page may have moved or the address may be incorrect.</p>
        <Link className="button button-primary" to="/">Return to home</Link>
      </div>
    </main>
  );
}
