import React from "react";

interface Props {
    name: string;
    price: number;
    onAdd: (name: string, price: number) => void;
}

const MenuItem: React.FC<Props> = ({ name, price, onAdd }) => {
    const handleAdd = (): void => {
        onAdd(name, price);
    };

    return (
        <div
            style={{
                border: "1px solid gray",
                borderRadius: "10px",
                padding: "10px",
                marginBottom: "10px",
            }}
        >
            <p>{name}</p>
            <p>Price: {price} KGS</p>
            <button onClick={handleAdd}>Добавить</button>
        </div>
    );
};

export default MenuItem;
