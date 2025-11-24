import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div className=" mt-16 flex flex-col md:flex-row items-center gap-8 md:items-start md:justify-between md:gap-0 bg-gray-800 p-8 rounded-lg">
      <div className=" flex flex-col gap-4 items-center md:items-start">
        <Link className="flex items-center" href="/">
          <Image
            width={36}
            height={36}
            className="w-6 h-6 sm:w-9 sm:h-9"
            src="/logo.png"
            alt="TrandImg"
          />
          <p className="text-md  hidden md:block tracking-wider font-medium text-white">
            Brand
          </p>
        </Link>

        <p className="text-sm text-gray-400">@ 2025 Brand.</p>
        <p className="text-sm text-gray-400">All rights reserved.</p>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="/">Homepage</Link>
        <Link href="/"> Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy Policy</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="/">Homepage</Link>
        <Link href="/"> Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy Policy</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="/">Homepage</Link>
        <Link href="/"> Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy Policy</Link>
      </div>
    </div>
  );
};

export default Footer;
