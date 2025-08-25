import React, { useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Menu from "@mui/material/Menu";
import { Badge } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Table from "react-bootstrap/esm/Table";
import { DLT } from "../redux/actions/action";

function Header() {
  const getdata = useSelector((state) => state.cartReducer.cart);
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const [price, setPrice] = useState(0);
  const open = Boolean(anchorEl);

  useEffect(() => {
    let total = () => {
      let price = 0;
      getdata.map((el) => {
        price = el.price + price;
      });
      setPrice(price);
    };
    total();
  }, [getdata]);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const remove = (id) => {
    dispatch(DLT(id));
  };

  return (
    <Navbar bg="primary" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="/">
          <i className="fa-solid fa-frog"></i>Redux_AddToCart
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="/">Home</Nav.Link>
        </Nav>
        <Badge
          badgeContent={getdata.length}
          color="success"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
        >
          <i
            className="fa-solid fa-cart-shopping"
            style={{ fontSize: "1.27em", color: "ivory" }}
          />
        </Badge>
      </Container>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": "basic-button",
          },
        }}
      >
        {getdata.length ? (
          <div className="card_details" style={{ width: "24rem", padding: 10 }}>
            <Table>
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Resturant name</th>
                </tr>
              </thead>
              <tbody>
                {getdata.map((el) => (
                  <tr key={el.id}>
                    <td>
                      <NavLink to={`/cart/${el.id}`} onClick={handleClose}>
                        <img
                          style={{ width: "5rem", height: "5rem" }}
                          src={el.imgdata}
                          alt="item"
                        />
                      </NavLink>
                    </td>
                    <td>
                      <p>{el.rname}</p>
                      <p>Price : ₹{el.price}</p>
                      <p>Quantity : {el.qnty}</p>
                      <p
                        style={{
                          color: "red",
                          fontSize: 20,
                          cursor: "pointer",
                        }}
                        onClick={() => remove(el.id)}
                      >
                        <i className="fas fa-trash smalltrash" />
                      </p>
                    </td>
                    <td
                      className="mt-5"
                      style={{ color: "red", cursor: "pointer" }}
                      onClick={() => remove(el.id)}
                    >
                      <i className="fas fa-trash largetrash" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <p className="text-left">Total : ₹ {price}</p>
          </div>
        ) : (
          <div
            className="card_details d-flex justify-content-center align-items-center"
            style={{ width: "24rem", padding: 10, position: "relative" }}
          >
            <i
              className="fas fa-close smallclose"
              onClick={handleClose}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                fontSize: 20,
                cursor: "pointer",
              }}
            ></i>
            <p style={{ fontSize: 22 }}>Your cart is empty</p>
            <img
              src="./cart.gif"
              alt="empty cart"
              className="emptycart_img"
              style={{ width: "5rem", padding: 10 }}
            />
          </div>
        )}
      </Menu>
    </Navbar>
  );
}

export default Header;
