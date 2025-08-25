import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { DLT, ADD } from "../redux/actions/action";

function CardsDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [itemsdetails, setItemsdetais] = useState({});

  const getdata = useSelector((state) => state.cartReducer.cart);
  const dispatch = useDispatch();
  useEffect(() => {
    setItemsdetais(() => getdata.find((item) => item.id === Number(id)));
  }, [id, getdata]);

  const add = (e) => {
    dispatch(ADD(e));
  };

  const remove = (el) => {
    dispatch(DLT(el));
    navigate("/");
  };

  return (
    <>
      <div className="container mt-2">
        <h2 className="text-center">Items Details Name</h2>
        <section className="container  mt-3">
          <div className="itemsdetails d-flex flex-row justify-content-center align-items-center">
            <div className="items_img">
              <img src={itemsdetails.imgdata} alt="item" />
            </div>
            <div className="details">
              <Table>
                <tbody>
                  <tr>
                    <td>
                      <p>
                        <strong>Resturant :</strong> {itemsdetails.rname}
                      </p>
                      <p>
                        <strong>Price :</strong> {itemsdetails.price}
                      </p>
                      <p>
                        <strong>Dishes :</strong> {itemsdetails.address}
                      </p>
                      <p>
                        <strong>Total :</strong> ₹ 300
                      </p>
                      <div
                        className="mt-5 d-flex justify-content-around align-items-center"
                        style={{
                          background: "#ddd",
                          color: "#111",
                          width: 100,
                          cursor: "pointer",
                        }}
                      >
                        <span
                          style={{ fontSize: "28" }}
                          onClick={remove(itemsdetails)}
                        >
                          -
                        </span>
                        <span style={{ fontSize: "22" }}>
                          {itemsdetails.qnty}
                        </span>
                        <span
                          style={{ fontSize: "28" }}
                          onClick={add(itemsdetails)}
                        >
                          +
                        </span>
                      </div>
                    </td>
                    <td>
                      <p>
                        <strong>Rating :</strong>{" "}
                        <span
                          style={{
                            background: "green",
                            color: "#fff",
                            padding: "2px 5px",
                            borderRadius: "5px",
                          }}
                        >
                          {itemsdetails.rating} ★
                        </span>{" "}
                      </p>
                      <p>
                        <strong>Order Review :</strong>{" "}
                        <span>{itemsdetails.somedata}</span>{" "}
                      </p>
                      <p>
                        <strong>Remove :</strong>
                        <span>
                          <i
                            onClick={() => remove(itemsdetails.id)}
                            className="fas fa-trash"
                            style={{
                              color: "red",
                              fontSize: "1.2rem",
                              cursor: "pointer",
                            }}
                          ></i>
                        </span>{" "}
                      </p>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default CardsDetails;
