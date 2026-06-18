import Layout from "./Layout";
import UserCard from "./UserCard";
import Button from "./Button";
import Header from "./Header";
import Footer from "./Footer";

function App() {
  const handleClick = () => {
    alert("Welcome to React Components Demo!");
  };

  return (
    <Layout
      headerTitle="React Components Demo"
      footerText="© 2026 Vijay React App"
    >
      <h2>User Information</h2>

      <UserCard name="Rahul Sharma" age={22} />
      <UserCard name="Priya Patel" age={21} />
      <UserCard name="Arjun Kumar" age={23} />

      <Button
        label="Click Me"
        onClick={handleClick}
      />
    </Layout>
  );
}

export default App;