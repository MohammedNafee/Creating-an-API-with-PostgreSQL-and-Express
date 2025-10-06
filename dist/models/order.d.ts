export type Order = {
    id: number;
    order_date: Date;
};
export declare class OrderStore {
    index(): Promise<Order[]>;
    show(id: number): Promise<Order>;
    create(o: Order): Promise<Order>;
    delete(id: number): Promise<Order>;
    update(id: number, o: Order): Promise<Order>;
    addProduct(quantity: number, orderId: number, productId: number): Promise<Order>;
    removeProduct(orderId: number, productId: number): Promise<Order>;
}
//# sourceMappingURL=order.d.ts.map