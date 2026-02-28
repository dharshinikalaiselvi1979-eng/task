import { Link } from "react-router-dom";

function TaskCard({ task }) {
  return (
    <Link to={`/tasks/${task.id}`}>
      <div
        className={`p-4 border rounded-lg shadow hover:shadow-lg transition ${
          task.completed ? "bg-green-100" : "bg-gray-100"
        }`}
      >
        <h2 className="font-semibold">{task.title}</h2>
        <p className="text-sm mt-2">
          Status:{" "}
          <span
            className={
              task.completed ? "text-green-600 font-bold" : "text-red-500"
            }
          >
            {task.completed ? "Completed" : "Not Completed"}
          </span>
        </p>
      </div>
    </Link>
  );
}

export default TaskCard;