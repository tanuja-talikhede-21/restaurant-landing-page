import React, { useState } from 'react'
import { BsCart2 } from "react-icons/bs";
import logo from '../assets/Logo.svg'
import { HiOutlineBars3 } from "react-icons/hi2";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import CommentRoundedIcon from "@mui/icons-material/CommentRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";
import { Link } from 'react-scroll';

const Navbar = () => {

    let [openMenu, setOpenMenu] = useState(false)

    let menuOption = [
        {
            text: "Home",
            icon: <HomeIcon />
        },
        {
            text: "About",
            icon: <InfoIcon />
        },
        {
            text: "Testimonial",
            icon: <CommentRoundedIcon />
        },
        {
            text: "Contact",
            icon: <PhoneRoundedIcon />
        },
        {
            text: "Cart",
            icon: <ShoppingCartRoundedIcon />
        }
    ]
    return (
        <nav>
            <div className="nav-logo-container">
                <img src={logo} alt="" />
            </div>
            <div className="navbar-links-container">
                <Link to={"home"} smooth duration={500}>Home</Link>
                <Link smooth duration={1000} to={"about"}>About</Link>
                <Link smooth duration={500} to={"testimonial"}>Testimonials</Link>
                <Link smooth duration={500} to={"contact"}>Contact</Link>
                <Link smooth duration={500} to={"contact"}>
                    <BsCart2 className='navbar-cart-icon' />
                </Link>
                <button className='primary-botton'>Booking Now</button>
            </div>
            <div className="navbar-menu-container">
                <HiOutlineBars3 onClick={() => setOpenMenu(true)}  className='icon-bar'/>
            </div>
            <Drawer open={openMenu} onClose={() => setOpenMenu(false)} anchor='right'>
                <Box sx={{ width: 250 }}
                    role="presentation"
                    onClick={() => setOpenMenu(false)}
                    onKeyDown={() => setOpenMenu(false)}>

                    <List>
                        {menuOption.map((item) => {
                            return <List to={item.link} smooth={true} duration={500}>
                                <ListItem key={item.text} disablePadding>
                                    <ListItemButton>
                                        <ListItemIcon>{item.icon}</ListItemIcon>
                                        <ListItemText>{item.text}</ListItemText>
                                    </ListItemButton>
                                </ListItem>
                            </List>
                        })}
                    </List>
                </Box>
                <Divider />
            </Drawer>
        </nav>
    )
}

export default Navbar
