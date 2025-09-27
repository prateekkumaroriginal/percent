import SidebarItem from "./SidebarItem";

const MainSidebar = () => {
  const items = [
    { label: "Projects", href: "/projects" },
    { label: "My Tasks", href: "/my-tasks" },
    { label: "Planning", href: "/plans" },
  ];

  return (
    <aside className="flex flex-col h-full w-60 gap-1 p-2 border-r">
      {items.map((item, i) => (
        <SidebarItem
          key={i}
          label={item.label}
          href={item.href}
        />
      ))}
    </aside>
  );
}

export default MainSidebar;