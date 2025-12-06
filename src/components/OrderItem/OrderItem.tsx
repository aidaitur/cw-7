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
        <div className="order-item d-flex justify-content-between align-items-center">
            <div>
                <p className="m-0">{name} × {count}</p>
                <p className="m-0 text-muted">Price: {price * count} KGS</p>
            </div>

            <button className="btn btn-danger d-flex align-items-center gap-2" onClick={handleRemove}>
                <i className="bi bi-trash"></i>
                Delete
            </button>
        </div>
    );
};

export default OrderItem;
