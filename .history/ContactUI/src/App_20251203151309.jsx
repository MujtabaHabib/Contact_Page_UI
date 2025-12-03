import React from "react";
import Navigation from "./components/Navigation/Navigation";
import ContactHeader from "./components/ContactHeader/ContactHeader";
import ContactForm from "./components/Contact/ContactForm";
import Button from "./components/Button/Button";

function App() {
  return (
    <>
      <Navigation />
      <ContactHeader />
      <ContactForm />

      {/* Test Button (Optional) */}
      {/* <Button text="Click Me" /> */}
    </>
  );
}

export default App;
