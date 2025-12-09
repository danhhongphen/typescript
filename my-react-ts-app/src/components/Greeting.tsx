// Props with required and optional properties
interface GreetingProps {
  name: string;           // Required prop
  age?: number;           // Optional prop (note the ?)
  isStudent?: boolean;    // Optional prop
}

function Greeting({ name, age, isStudent = false }: GreetingProps) {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Hello, {name}!</h2>
      {age && <p>You are {age} years old.</p>}
      {isStudent && <p>Status: Student</p>}
    </div>
  );
}

export default Greeting;
