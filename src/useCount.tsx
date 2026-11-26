import { useMemo, useCallback, useState } from "react";

function useCount() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = useCallback(() => {
    setCount((count) => count - 1);
  }, [setCount]);
  const res = useMemo(() => {
    console.log("update res memo");
    return count < 5 ? 1 : count < 15 ? 20 : count < 20 ? 50 : null;
  }, [count]);

  return { count, res, increment, decrement };
}

export default useCount;
