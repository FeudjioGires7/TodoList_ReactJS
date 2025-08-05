// import Button from "./components/Button";
// import Card from "./components/Card";
// import Dashboard from "./components/Dashboard";
// import Minutor from "./components/Minutor";

import TodoListItem from "./components/TodoListComponent/TodoListItem";

// import Navbar from "./components/Navbar";
function App() {
  return (
    // <div>
    //   <Navbar/>
    //   <Dashboard/>
    //   <Card color="color"> Card Default </Card>
    //   <Card color="bg-purple-500"> Card Purple </Card>
    //   <Card color="bg-green-500"> Card Green </Card>
    //   <Card color="bg-yellow-500"> Card Yellow </Card>
    //   <div>
    //     <Button initialCount={3}/>
    //   </div>

    //   <div>
    //     <Minutor/>
    //   </div>
    // </div>
    <div className="bg-indigo-400 vh-100 min-h-screen p-5">
      <TodoListItem/>
    </div>
  );
}

export default App;
