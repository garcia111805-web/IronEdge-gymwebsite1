import { Helmet } from "react-helmet-async";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileActionBar from "./MobileActionBar";

interface PageLayoutProps {
  title: string;
  description: string;
  canonical?: string;
  children: React.ReactNode;
  schema?: object;
}

const PageLayout = ({ title, description, canonical, children, schema }: PageLayoutProps) => (
  <>
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
    <Navbar />
    <main className="pt-16 lg:pt-20">{children}</main>
    <Footer />
    <MobileActionBar />
    <div className="h-14 lg:hidden" />
  </>
);

export default PageLayout;
