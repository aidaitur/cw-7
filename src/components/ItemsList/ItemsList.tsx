import React from "react";
import type {MenuItemType} from "../../App";
import MenuItem from "../MenuItem/MenuItem";

interface Props {
    menu: MenuItemType[];
    onAdd: (name: string, price: number) => void;
}

const ItemsList: React.FC<Props> = ({ menu, onAdd }) => {
    return (
        <div className={"item-list"}>
            <h3>Add items:</h3>

            {menu.map((item) => {
                return (
                    <MenuItem
                        key={item.name}
                        name={item.name}
                        price={item.price}
                        onAdd={onAdd}
                    />
                );
            })}
        </div>
    );
};

export default ItemsList;
