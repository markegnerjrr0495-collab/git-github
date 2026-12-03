"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ maxWidth: 480, margin: "4rem auto", textAlign: "center" }}>
      <h1>Hello, Claude! 👋</h1>
      <h2>Hello, Mark!</h2>
      <p>Your Next.js app is running.</p>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </main>
  );
}
