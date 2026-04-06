import NavBar from "./NavBar";
import Greeting from "./Greeting";
import Footer from "./Footer";
import Card from "./Card";
import Button from "./Button";
import Banner from "./Banner";
import Testimonial from "./Testimonial";

import heroImg from "./assets/hero.png"; // Example image
import userPhoto from "./assets/react.svg"; // Example photo for testimonial

function App() {
  return (
    <div>
      <NavBar />
      <Greeting />
      <Banner message="Welcome to our React App!" />

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <Card image={heroImg} title="Title 1" description="Description 1" />
        <Card image={heroImg} title="Title 2" description="Description 2" />
      </div>

      <div style={{ margin: "20px 0" }}>
        <Button text="Click Me" type="primary" size="medium" />
        <Button text="Learn More" type="secondary" size="small" />
        <Button text="Subscribe" type="primary" size="large" />
      </div>

      <Testimonial
        quote="This product changed my life!"
        name="Jane Doe"
        photo={userPhoto}
      />

      <Footer />
    </div>
  );
}

export default App;