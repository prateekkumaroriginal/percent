"use client"

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarItemProps {
  label: string;
  href: string;
}

const SidebarItem = ({
  label,
  href
}: SidebarItemProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      className={cn(
        "flex w-full items-center p-2 rounded hover:bg-primary/5 transition",
        isActive && "bg-primary/10"
      )}
      href={href}
    >
      {label}
    </Link>
  );
}

export default SidebarItem;