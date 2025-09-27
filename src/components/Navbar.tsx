import { UserButton } from "@clerk/nextjs";

const Navbar = () => {
  return (
    <nav className="flex w-full h-12 px-4 items-center justify-between border-b">
      {/* TODO: Logo here instead */}
      <div>Percent</div>
      <UserButton />
    </nav>
  );
}

export default Navbar;