import React from "react";
import type { MenuItemType } from "../../App";
import "../../App.css";
import MenuItem from "../MenuItem/MenuItem";

interface Props {
    menu: MenuItemType[];
    onAdd: (name: string, price: number) => void;
}

const ItemsList: React.FC<Props> = ({ menu, onAdd }) => {
    return (
        <div className="item-list">
            <h3>Add items:</h3>

            {menu.map((item) => (
                <div key={item.name} className="mb-2">
                    <MenuItem
                        name={item.name}
                        price={item.price}
                        onAdd={onAdd}
                    />
                </div>
            ))}
        </div>
    );
};

export default ItemsList;
