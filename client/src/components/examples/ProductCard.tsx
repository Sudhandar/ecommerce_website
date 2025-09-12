import ProductCard from '../ProductCard'
import speakerImage from '@assets/generated_images/Bluetooth_speaker_product_photo_c86eb29d.png'

export default function ProductCardExample() {
  return (
    <div className="w-80">
      <ProductCard
        id="1"
        name="Premium Bluetooth Speaker"
        price={89.99}
        originalPrice={119.99}
        image={speakerImage}
        category="Electronics"
        isNew={true}
        isSale={true}
      />
    </div>
  )
}