import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import speakerImage from '@assets/generated_images/Bluetooth_speaker_product_photo_c86eb29d.png'
import tshirtImage from '@assets/generated_images/Gray_t-shirt_product_photo_8af1fa45.png'
import bottleImage from '@assets/generated_images/Water_bottle_product_photo_304abc62.png'
import backpackImage from '@assets/generated_images/Leather_backpack_product_photo_55ae44eb.png'

export default function HomePage() {
  // todo: remove mock functionality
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
    },
    {
      id: "5",
      name: "Wireless Earbuds Pro",
      price: 149.99,
      originalPrice: 199.99,
      image: speakerImage,
      category: "Electronics",
      isSale: true
    },
    {
      id: "6",
      name: "Cotton Blend Hoodie",
      price: 69.99,
      image: tshirtImage,
      category: "Clothing",
      isNew: true
    },
    {
      id: "7",
      name: "Minimalist Watch",
      price: 199.99,
      image: bottleImage,
      category: "Accessories"
    },
    {
      id: "8",
      name: "Canvas Messenger Bag",
      price: 89.99,
      originalPrice: 109.99,
      image: backpackImage,
      category: "Accessories",
      isSale: true
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <ProductGrid products={mockProducts} category="New Arrivals" />
      </main>
      <Footer />
    </div>
  );
}