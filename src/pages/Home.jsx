import { useEffect, useState } from "react";

function Home() {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.adviceslip.com/advice")
      .then((res) => res.json())
      .then((data) => {
        setAdvice(data.slip.advice);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Random Advice</h1>

      {loading ? (
        <p className="text-gray-500">Loading advice...</p>
      ) : (
        <p className="text-lg text-blue-600">{advice}</p>
      )}
    </div>
  );
}

export default Home;