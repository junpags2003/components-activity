import Greeting from "./components/Greeting";
import Welcome from "./components/Welcome";
import Counter from "./components/Counter";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import Card from "./components/Card";
import LoginForm from "./components/LoginForm";

function App() {
  return (
    <div>
      <Header />
      <Greeting />
      <Welcome name="Edmar" />
      <Counter />
      <Card title="Reusable Components Demo">
        <Button label="Click Me" onClick={() => alert("Clicked!")} />
      </Card>
      <LoginForm />
      <Footer />
    </div>
  );
}

export default App;