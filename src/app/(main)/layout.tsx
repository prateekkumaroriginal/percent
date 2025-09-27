import MainSidebar from "@/components/MainSidebar";
import Navbar from "@/components/Navbar";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <MainSidebar />
        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;