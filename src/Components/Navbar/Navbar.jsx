import React from 'react'
import "./Navbar.css"
import {
  HomeOutlined,
  FundProjectionScreenOutlined,
  LaptopOutlined,
  ContactsOutlined
} from '@ant-design/icons';
import { useGlobalContext } from 'context/GlobalContext';

const Navbar = () => {
  const { setSelectedIndex, selectedIndex } = useGlobalContext();

  return (
    <div className='box-container'>
      <div className={`box ${selectedIndex === 0 ? "active" : ""}`} onClick={() => setSelectedIndex(0)}>
        <HomeOutlined style={{ fontSize: "24px" }} />
        <span>Home</span>
      </div>

      <div className={`box ${selectedIndex === 1 ? "active" : ""}`} onClick={() => setSelectedIndex(1)}>
        <FundProjectionScreenOutlined style={{ fontSize: "24px" }} />
        <span>Work</span>
      </div>

      <div className={`box ${selectedIndex ===2 ? "active" :""}`} onClick={() => setSelectedIndex(2)}>
        <LaptopOutlined style={{ fontSize: "24px" }} />
        <span>Skills</span>
      </div>

      <div className={`box ${selectedIndex ===3 ? "active" :""}`} onClick={() => setSelectedIndex(3)}>
        <ContactsOutlined style={{ fontSize: "24px" }} />
        <span>Contact</span>
      </div>
    </div>
  )
}

export default Navbar;