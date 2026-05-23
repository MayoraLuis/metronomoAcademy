import Sidebar from "../components/Sidebar";

function DashboardLayout({ children }) {
  return (
    <div>
      <Sidebar />
      <div className="main-content">{children}</div>
    </div>
  );
}

export default DashboardLayout;