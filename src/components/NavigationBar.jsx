import { Link } from "react-router-dom";

function NavigationBar() {
  return (
    <nav className="bg-blue-500 p-4 text-white flex gap-6">
      <Link to="/" className="font-bold hover:underline">
        Home
      </Link>
      <Link to="/tasks" className="font-bold hover:underline">
        Tasks
      </Link>
    </nav>
  );
}

export default NavigationBar;