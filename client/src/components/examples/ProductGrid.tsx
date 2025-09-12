import ProductGrid from '../ProductGrid'
import speakerImage from '@assets/generated_images/Bluetooth_speaker_product_photo_c86eb29d.png'
import tshirtImage from '@assets/generated_images/Gray_t-shirt_product_photo_8af1fa45.png'
import bottleImage from '@assets/generated_images/Water_bottle_product_photo_304abc62.png'
import backpackImage from '@assets/generated_images/Leather_backpack_product_photo_55ae44eb.png'

export default function ProductGridExample() {
  const mockProducts = [
    {
      id: "1",
      name: "Premium Bluetooth Speaker",
      price: 89.99,
      originalPrice: 119.99,
      image: speakerImage,
      category: "Electronics",
      isNew: true,
      isSale: true
    },
    {
      id: "2", 
      name: "Organic Cotton T-Shirt",
      price: 29.99,
      image: tshirtImage,
      category: "Clothing",
      isNew: true
    },
    {
      id: "3",
      name: "Stainless Steel Water Bottle",
      price: 24.99,
      originalPrice: 34.99,
      image: bottleImage,
      category: "Accessories",
      isSale: true
    },
    {
      id: "4",
      name: "Premium Leather Backpack",
      price: 159.99,
      image: backpackImage,
      category: "Accessories"
    }
  ]

  return <ProductGrid products={mockProducts} category="New Arrivals" />
}