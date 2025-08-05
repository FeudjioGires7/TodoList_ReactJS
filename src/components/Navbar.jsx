export default function Navbar() {
    return <header className="bg-blue-600 p-3 w-full">
        <nav className="mx-3">
            <ul className="flex justify-between item-center text-white">
                <li><a href="">Home</a></li>
                <div className="flex gap-3 item-center">
                    <li>
                        <a href="">About us</a>
                    </li>
                    <li>
                        <a href="">Contact</a>
                    </li>
                </div>
            </ul>
        </nav>
    </header>
}