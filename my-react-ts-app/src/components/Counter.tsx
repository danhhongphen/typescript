import { useState } from 'react';

// Define the props interface for type safety
interface CounterProps {
  initialCount?: number;
  step?: number;
}

// A simple counter component to learn TypeScript + React
function Counter({ initialCount = 0, step = 1 }: CounterProps) {
  // useState with TypeScript - the type is inferred as number
  const [count, setCount] = useState<number>(initialCount);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  const reset = () => setCount(initialCount);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Counter Component</h2>
      <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>Count: {count}</p>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={decrement}>- Decrement</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>+ Increment</button>
      </div>
    </div>
  );
}

export default Counter;
