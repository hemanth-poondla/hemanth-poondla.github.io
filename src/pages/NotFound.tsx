import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="wrap nf">
        <section>
          <div className="eyebrow">Error / route not found</div>
          <h1 className="nf-code"><span className="orange">404</span></h1>
          <p className="pg-lede">There's nothing at <strong>{location.pathname}</strong>. It may have moved, or never existed.</p>
          <div className="pg-actions">
            <Link className="pg-btn solid" to="/">Back home <span>→</span></Link>
            <Link className="pg-btn" to="/projects">See the products</Link>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default NotFound;
