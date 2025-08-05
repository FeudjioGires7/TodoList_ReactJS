import Notification from "./DashbordComponents/Notification";
import Stats from "./DashbordComponents/Stats";
import Task from "./DashbordComponents/Task";

export default function Dashboard() {
    return <div className="bg-gray-700 rounded-md w-[75%] my-5 mx-auto border border-black p-5 mt-5">
        <h1 className="text-white text-3xl font-bold">Dashboard</h1>
        <p className="text-white text-xs">Statistiques reelle de l&apos;application</p>
        <div className="flex justify-between my-5">
            <Notification/>
            <Stats/>
            <Task/>
        </div>
    </div>
}