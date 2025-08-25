import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Cardsdata from "./CardsData";
import "./style.css";
import { useDispatch } from "react-redux";
import { ADD } from "../redux/actions/action";

function Cards() {
  const [data, setData] = useState(Cardsdata);

  const dispatch = useDispatch();

  const add = (e) => {
    dispatch(ADD(e));
  };
  return (
    <div className="container mt-3">
      <h2 className="text-center">Add to Cart Project</h2>
      <div className="row d-flex justify-content-center align-items-center">
        {data.map((el, id) => {
          return (
            <Card
              key={id}
              style={{ width: "22rem", border: "none" }}
              className="mx-2 mt-4 card_style"
            >
              <Card.Img
                className="mt-3"
                variant="top"
                src={el.imgdata}
                style={{ height: "14rem" }}
              />
              <Card.Body>
                <Card.Title>{el.rname}</Card.Title>
                <Card.Text>Price : ₹{el.price}</Card.Text>
                <div className="button_div d-flex justify-content-center">
                  <Button
                    className="col-lg-12"
                    variant="primary"
                    onClick={() => add(el)}
                  >
                    Add to cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default Cards;
