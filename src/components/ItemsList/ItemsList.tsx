import React from "react";
import type { MenuItemType } from "../../App";
import '../../App.css';

import MenuItem from "../MenuItem/MenuItem";

interface Props {
    menu: MenuItemType[];
    onAdd: (name: string, price: number) => void;
}

const ItemsList: React.FC<Props> = ({ menu, onAdd }) => {
    const foodNames = ["Hamburger", "Cheeseburger", "Fries"];

    return (
        <div className="item-list">
            <h3>Add items:</h3>

            {menu.map((item) => {
                const isFood = foodNames.includes(item.name);

                return (
                    <div key={item.name} className="d-flex align-items-center mb-2">

                        <span className="me-2">
                            {isFood && <i className="bi bi-utensils"></i>}
                            {!isFood && <i className="bi bi-cup-hot"></i>}
                        </span>


                        <MenuItem
                            name={item.name}
                            price={item.price}
                            onAdd={onAdd}
                        />
                    </div>
                );
            })}
        </div>
    );
};

export default ItemsList;
