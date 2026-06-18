function Footer({ text }) {
  return (
    <footer
      style={{
        backgroundColor: "#1e3a8a",
        color: "white",
        padding: "15px",
        textAlign: "center",
        marginTop: "20px"
      }}
    >
      <p>{text}</p>
    </footer>
  );
}

export default Footer;
