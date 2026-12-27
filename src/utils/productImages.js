export function getProductImage(product) {
  const name = String(product?.name || '').toLowerCase()
  const category = String(product?.category || '').toLowerCase()

  if (name.includes('milk')) return '/images/fresh milk.jpeg'
  if (name.includes('paneer') || name.includes('pnir')) return '/images/paneer.jpeg'
  if (name.includes('butter') || name.includes('makhn')) return '/images/butter.jpeg'
  if (name.includes('ghee') || name.includes('ghi')) return '/images/ghee.jpeg'
  if (name.includes('curd') || name.includes('di')) return '/images/curd.jpeg'
  if (name.includes('yogurt')) return '/images/greek yogurt.jpeg'
  if (name.includes('egg') || name.includes('layer')) return '/images/egg.jpeg'
  if (name.includes('broiler') || name.includes('hash')) return '/images/broiler.jpeg'
  if (category.includes('poultry')) return '/images/poultry & egg.png'
  if (category.includes('cattle') || name.includes('cattle')) return '/images/cattle.jpeg'

  if (category.includes('dairy')) return '/images/fresh milk.jpeg'

  return '/images/poultry & egg.png'
}

export function normalizeProductImages(products) {
  return (products || []).map(product => ({
    ...product,
    image: getProductImage(product)
  }))
}
