import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

const App = () => {
  return (
    <section className="grid place-items-center h-screen bg-amber-100">
      <div className="border w-full border-amber-900 rounded-md bg-amber-800 max-w-2xl p-2">
        <h2 className="text-4xl font-mono text-white">Todo List</h2>
        <AddTask />
        <ListTask />
      </div>
    </section>
  );
};

export default App;
