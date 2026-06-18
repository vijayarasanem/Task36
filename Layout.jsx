import Header from "./Header";
import Footer from "./Footer";

function Layout({ children, headerTitle, footerText }) {
  return (
    <div>
      <Header title={headerTitle} />

      <main
        style={{
          padding: "20px",
          minHeight: "300px"
        }}
      >
        {children}
      </main>

      <Footer text={footerText} />
    </div>
  );
}

export default Layout;