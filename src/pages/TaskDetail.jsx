import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTask(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="p-6 text-gray-500">Loading task details...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Task Detail</h1>

      <div className="p-4 border rounded-lg shadow bg-gray-100">
        <h2 className="font-semibold mb-2">{task.title}</h2>
        <p>
          Status:{" "}
          <span
            className={
              task.completed
                ? "text-green-600 font-bold"
                : "text-red-500 font-bold"
            }
          >
            {task.completed ? "Completed" : "Not Completed"}
          </span>
        </p>
        <p className="text-sm mt-2">Task ID: {task.id}</p>
      </div>

      <Link
        to="/tasks"
        className="inline-block mt-4 text-blue-500 font-semibold hover:underline"
      >
        ← Back to Tasks
      </Link>
    </div>
  );
}

export default TaskDetail;