import React from "react";
import type { OrderItem } from "../../App";

import OrderItemComponent from "../OrderItem/OrderItem";

interface Props {
    items: OrderItem[];
    total: number;
    onRemove: (name: string) => void;
}

const OrderDetails: React.FC<Props> = ({ items, total, onRemove }) => {
    if (items.length === 0) {
        return (
            <div style={{ width: "300px", border: "1px solid black", padding: "10px" }}>
                <h3>Order details:</h3>
                <p>Order is empty!</p>
                <p>Please add some items.</p>
            </div>
        );
    }

    return (
        <div className="order-details">
            <h3>Order details:</h3>

            {items.map((item) => {
                return (
                    <OrderItemComponent
                        key={item.name}
                        name={item.name}
                        count={item.count}
                        price={item.price}
                        onRemove={onRemove}
                    />
                );
            })}

            <h3>Total price: {total} KGS</h3>
        </div>
    );
};

export default OrderDetails;
