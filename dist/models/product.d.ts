export type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
};
export declare class ProductStore {
    index(): Promise<Product[]>;
    show(id: number): Promise<Product>;
    create(p: Product): Promise<Product>;
    delete(id: number): Promise<Product>;
    update(id: number, p: Product): Promise<Product>;
}
//# sourceMappingURL=product.d.ts.map