import { Button } from "../button";

interface UserProps {
    email: string;
}

const Navbar = () => {

    return (
        <nav className="flex py-6 px-8 border-b w-full justify-between">
            <span className="font-medium">Email</span>
            <Button>Logout</Button>
        </nav>
    );
}

export default Navbar;