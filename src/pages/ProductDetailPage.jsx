import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { products } from '../data/products'
import ProductDetail from '../components/product/ProductDetail'
import ProductNotFound from '../components/product/ProductNotFound'

function ProductDetailPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.id === productId)

  if (!product) {
    return <ProductNotFound variant="page" />
  }

  return (
    <div className="bg-ivory">
      <div className="mx-auto hidden max-w-6xl px-4 pt-6 sm:px-6 lg:block lg:px-8">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="group inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-forest"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Back to shop
        </button>
      </div>
      <ProductDetail key={product.id} product={product} variant="page" />
    </div>
  )
}

export default ProductDetailPage
