
import React from 'react';
import Image from 'next/image';
import { Product } from '../../types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Image src={product.image} alt={product.title} width={400} height={400} className="object-cover w-full h-64" />
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="text-xl font-semibold text-foreground truncate">{product.title}</CardTitle>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <p className="text-2xl font-bold text-primary">${product.price}</p>
        <Button size="lg">Add to Cart</Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
