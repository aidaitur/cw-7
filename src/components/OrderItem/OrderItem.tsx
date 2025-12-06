import React from "react";

interface Props {
    name: string;
    price: number;
    count: number;
    onRemove: (name: string) => void;
}

const OrderItem: React.FC<Props> = ({ name, price, count, onRemove }) => {
    const handleRemove = (): void => {
        onRemove(name);
    };

    return (
        <div
           className="order-item"
        >
            <p>
                {name} × {count}
            </p>
            <p>Price: {price * count} KGS</p>
            <button onClick={handleRemove}>Удалить</button>
        </div>
    );
};

export default OrderItem;
