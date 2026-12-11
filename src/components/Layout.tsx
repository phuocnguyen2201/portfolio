import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

/** Page frame shared by every route: header, a single <main> landmark, and the contact footer. */
const Layout = ({ children }: { children: ReactNode }) => (
  <div className="bp-sheet flex min-h-screen flex-col">
    <Header />
    <main id="main" tabIndex={-1} className="bp-container flex flex-col pb-14 outline-none">
      {children}
    </main>
    <Footer />
  </div>
);

export default Layout;
