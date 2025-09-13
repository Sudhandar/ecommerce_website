import { useState } from "react";
import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useCart } from "@/hooks/use-cart";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isSale?: boolean;
}

export default function ProductCard({ 
  id, 
  name, 
  price, 
  originalPrice, 
  image, 
  category, 
  isNew = false, 
  isSale = false 
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart, isAddingToCart } = useCart();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await addToCart({
        productId: parseInt(id),
        quantity: 1,
        price: price
      });
      console.log('Added to cart:', id);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    console.log('Toggled wishlist:', id);
  };

  return (
    <Link href={`/product/${id}`} data-testid={`link-product-${id}`}>
      <div className="group bg-card border border-card-border rounded-md overflow-hidden hover-elevate cursor-pointer" data-testid={`card-product-${id}`}>
        {/* Image container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            data-testid={`img-product-${id}`}
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isNew && (
              <Badge variant="default" className="text-xs" data-testid={`badge-new-${id}`}>
                New
              </Badge>
            )}
            {isSale && (
              <Badge variant="destructive" className="text-xs" data-testid={`badge-sale-${id}`}>
                Sale
              </Badge>
            )}
          </div>

          {/* Wishlist button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background/90"
            onClick={handleToggleWishlist}
            data-testid={`button-wishlist-${id}`}
          >
            <Heart 
              className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
            />
          </Button>

          {/* Add to cart overlay */}
          <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              className="w-full"
              onClick={handleAddToCart}
              disabled={isAddingToCart}
              data-testid={`button-add-cart-${id}`}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              {isAddingToCart ? 'Adding...' : 'Add to Cart'}
            </Button>
          </div>
        </div>

        {/* Product info */}
        <div className="p-4">
          <div className="text-xs text-muted-foreground mb-1" data-testid={`text-category-${id}`}>
            {category}
          </div>
          <h3 className="font-medium text-card-foreground mb-2 line-clamp-2" data-testid={`text-name-${id}`}>
            {name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-card-foreground" data-testid={`text-price-${id}`}>
              ${price.toFixed(2)}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}