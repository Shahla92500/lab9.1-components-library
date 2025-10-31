import type {Product } from '../../types/index';

export interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription,
  showStockStatus,
  onAddToCart,
  children
}) => {
 
  return (
    <div className={`p-4 border-l-4 `}>
      <div className="flex justify-between items-center">
        <h1>{product.name}</h1>
        {showDescription} ? <p>{product.description} </p> : '';
        {showStockStatus} ? {product.price}  : ''; 
        onAddToCart(product.id)
      </div>
      {children}
    </div>
  );
};