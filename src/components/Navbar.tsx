import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex w-full items-center justify-between border-b-gray-200">
      {/* left */}
      <Link className="flex items-center" href="/">
        <Image
          width={36}
          height={36}
          className="w-6 h-6 sm:w-9 sm:h-9"
          src="/logo.png"
          alt="TrandImg"
        />
        <p className="text-md  hidden md:block tracking-wider font-medium">
          Brand
        </p>
      </Link>
      <div className=" flex items-center gap-6">
        {/* Right */}
        <SearchBar />
        <Link href="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShoppingCart className="w-4 h-4 text-gray-600" />
        <Link href="/login">singin</Link>
      </div>
    </nav>
  );
};

export default Navbar;
