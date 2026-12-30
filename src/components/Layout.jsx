
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({
  children,
  onCartClick,
  cartCount,
  onLoginClick,
  onHomeClick,
}) {
  return (
    <div className="min-h-screen w-full flex flex-col">

      <Navbar
        onCartClick={onCartClick}
        cartCount={cartCount}
        onLoginClick={onLoginClick}
        onHomeClick={onHomeClick}
      />

      <main className="flex-grow w-full">
        {children}
      </main>

      <Footer />

    </div>
  );
}

export default Layout;


