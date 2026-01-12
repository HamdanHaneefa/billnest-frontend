import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

const MainLayout = () => {
  return (
    <div className="page-container">
      <Outlet />
      <BottomNav />
    </div>
  );
};

export default MainLayout;
