import Link from "next/link";

const NavBar = () => {
    const navItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];
    return (
        <div className="fixed flex justify-evenly top-0 left-0 w-full z-50 p-5">
            {navItems.map((n) => (
                <div
                    key={n.name}
                    className="px-1 py-1 transition-all hover:border-b-2 hover:border-orange-500 hover:scale-120"
                >
                    <Link href={`${n.path}`}>{n.name}</Link>
                </div>
            ))}
        </div>
    );
};

export default NavBar;
