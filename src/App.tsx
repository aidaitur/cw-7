import React, { useState } from "react";
import ItemsList from "./components/ItemsList/ItemsList";
import OrderDetails from "./components/OrderDetails/OrderDetails";
import 'bootstrap-icons/font/bootstrap-icons.css';



export interface OrderItem {
    name: string;
    price: number;
    count: number;
}

export interface MenuItemType {
    name: string;
    price: number;
}

const App: React.FC = () => {
    const [order, setOrder] = useState<OrderItem[]>([]);

    const menu: MenuItemType[] = [
        { name: "Hamburger", price: 80 },
        { name: "Cheeseburger", price: 90 },
        { name: "Fries", price: 45 },
        { name: "Coffee", price: 70 },
        { name: "Tea", price: 50 },
        { name: "Cola", price: 40 },
    ];

    const addItem = (name: string, price: number) => {
        const updated = [...order];
        const found = updated.find((item) => item.name === name);

        if (found) {
            found.count += 1;
        } else {
            updated.push({ name, price, count: 1 });
        }

        setOrder(updated);
    };

    const removeItem = (name: string) => {
        const updated = order.filter((item) => item.name !== name);
        setOrder(updated);
    };

    const totalPrice = order.reduce((sum, item) => sum + item.price * item.count, 0);

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Fast Food Kiosk</h2>

            <div className="row g-4">
                <div className="col-md-4">
                    <OrderDetails items={order} total={totalPrice} onRemove={removeItem} />
                </div>

                <div className="col-md-8">
                    <ItemsList menu={menu} onAdd={addItem} />
                </div>
            </div>
        </div>
    );
};

export default App;
