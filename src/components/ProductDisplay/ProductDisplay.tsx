// import type {Product } from '../../types/index';
import Button from '../Button'
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
}

export interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}

function ProductDisplay({product, showDescription,showStockStatus, onAddToCart, children}: ProductDisplayProps){

  const handleAddToCart = () => {
    
    onAddToCart?.(product.id);
  };
  return (
    <div className="text-start pb-3 pt-6 ml-5  "> 

      <div className="size-62 ml-2 ">
          {product.imageUrl && <img src={product.imageUrl} alt="" /> }
      </div>
      <div className='grid grid-cols-3 pb-2 pt-2'>

          <Button 
            text={product.inStock ? 'Add' : 'any item avaiable'} 
            type='button' 
            disabled={!product.inStock}           
            onClick={handleAddToCart}
          />
      </div>

      <h1>Product Name: {product.name}</h1>
      <p>Price: {product.price}</p>      
        {showDescription && <p>Description: {product.description}  </p>}
        {product.inStock && showStockStatus && (
        <p>{product.inStock ? 'In stock' : 'Out of stock'}</p>

      )}
      {children}
    </div>
  )
}

export default ProductDisplay;

