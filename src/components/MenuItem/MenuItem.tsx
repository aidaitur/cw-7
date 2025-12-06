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
          className={"menu-item"}
        >
            <p>{name}</p>
            <p>Price: {price} KGS</p>
            <button onClick={handleAdd}>Add</button>
        </div>
    );
};

export default MenuItem;
