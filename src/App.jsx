import "./App.css";
import { Button } from "./shared/ui/Button/Button";

function App() {
  return (
    <div className="page">
      <Button color="primary">Primary</Button>

      <Button color="outline">Outline</Button>

      <Button color="secondary">Secondary</Button>

      <Button color="transparent">Transparent</Button>

      <Button color="primary" cta>
        CTA Button
      </Button>

      <Button color="primary" loading>
        Loading
      </Button>

      <Button color="disabled">Disabled</Button>

      <Button color="primary" circle>
        +
      </Button>
    </div>
  );
}

export default App;
