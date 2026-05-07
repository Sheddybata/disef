import { Outlet } from "react-router-dom";
import { DonateModalProvider } from "./DonateModal";
import { DonateFab } from "./DonateFab";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout() {
  return (
    <DonateModalProvider>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <DonateFab />
    </DonateModalProvider>
  );
}
