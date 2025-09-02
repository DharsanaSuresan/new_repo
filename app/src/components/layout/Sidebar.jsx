
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  HiOutlineViewGrid,
  HiOutlineCog,
  HiOutlineCalculator,
  HiChevronLeft,
  HiChevronRight,
  HiOutlineLightningBolt,
  HiOutlineChartPie,
} from 'react-icons/hi';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  return (
    <aside className="sidebar dash-card">
      <div className="sidebar-header">
        <div onClick={toggleSidebar} className="sidebar-toggle">
          {isCollapsed ? <HiChevronRight style={{ fontSize: '1.5rem'}} /> : <HiChevronLeft style={{ fontSize: '1.5rem'}} />}
        </div>
      </div>
      <ul className="sidebar-nav">
        <li>
          <NavLink to="/" end>
            <HiOutlineViewGrid />
            {!isCollapsed && <span>Dashboard</span>}
          </NavLink>
        </li>
        <li>
          <NavLink to="/appliances">
            <HiOutlineLightningBolt />
            {!isCollapsed && <span>Appliances</span>}
          </NavLink>
        </li>
        <li>
          <NavLink to="/usage">
            <HiOutlineChartPie />
            {!isCollapsed && <span>Usage</span>}
          </NavLink>
        </li>
        <li>
          <NavLink to="/bill">
            <HiOutlineCalculator />
            {!isCollapsed && <span>Bill</span>}
          </NavLink>
        </li>
        <li>
          <NavLink to="/settings">
            <HiOutlineCog />
            {!isCollapsed && <span>Settings</span>}
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
