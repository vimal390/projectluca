import React from "react";
import "../style/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} LUCA PETS</p>
      <p>Contact Us: lucabuddy@gmail.com<br/>
       PH: +91 04885 225522
      </p>
      <p>Made with ❤️ by Team</p>      
    </footer>
  );
}

export default Footer;
