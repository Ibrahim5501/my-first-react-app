import { useEffect, useState } from "react";
import "./App.css";
import Text from "./text";
import useCount from "./useCount";

function App() {
  const { count, res, increment, decrement } = useCount();
  const [result, setResult] = useState<number | null>(null);

  useEffect(() => {
    console.log("count changed", count);
    if (count < 5) {
      setResult(1);
      return;
    }
    if (count < 15) {
      setResult(20);
      return;
    }
    if (count < 20) {
      setResult(50);
      return;
    }
    return setResult(null);
  }, [count, setResult]);

  useEffect(() => {
    console.log("component updated", count, res);
  });
  return (
    <div>
      <Text text="Hello" id="text1" />
      <button onClick={decrement}> - </button>
      <Text text={`Count: ${count}`} id="text2" />
      <button onClick={increment}> + </button>
      <Text text={`Result: ${result}`} id="text3" />
      <Text text={`Res: ${res}`} id="text4" />
    </div>
  );
}

export default App;
