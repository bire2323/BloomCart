import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { products } from '../../data/products'
import ProductDetail from './ProductDetail'
import ProductNotFound from './ProductNotFound'

function ProductDetailModal() {
  const { productId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const backgroundLocation = location.state?.backgroundLocation
  const product = products.find((item) => item.id === productId)

  const handleClose = () => {
    if (backgroundLocation) {
      navigate(-1)
    } else {
      navigate('/', { replace: true })
    }
  }

  if (!product) {
    return <ProductNotFound variant="modal" onClose={handleClose} />
  }

  return <ProductDetail key={product.id} product={product} variant="modal" onClose={handleClose} />
}

export default ProductDetailModal
