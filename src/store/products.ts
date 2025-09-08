export type ProductVariant = {
  color: string
  size: string
  stock: number
}

// 新しい要求定義に基づく型定義
export type ProductSpecification = {
  material?: 'polyester' | 'cotton'  // カスタム系のみ
  printLocation?: 'front' | 'both'   // カスタム系のみ
  backPrint?: 'none' | 'nameNumber'  // ユニフォーム系のみ
}

export type ProductCategory = 'custom-tshirt' | 'custom-polo' | 'soccer' | 'basketball' | 'baseball'

export type PricingRule = {
  category: ProductCategory
  specification: ProductSpecification
  unitPrice: number
}

// 価格ルールの定義
const pricingRules: PricingRule[] = [
  { category: 'custom-tshirt', specification: { printLocation: 'front' }, unitPrice: 1500 },
  { category: 'custom-tshirt', specification: { printLocation: 'both' }, unitPrice: 1800 },
  { category: 'custom-polo', specification: { printLocation: 'front' }, unitPrice: 1500 },
  { category: 'custom-polo', specification: { printLocation: 'both' }, unitPrice: 1800 },
  { category: 'soccer', specification: { backPrint: 'none' }, unitPrice: 1400 },
  { category: 'soccer', specification: { backPrint: 'nameNumber' }, unitPrice: 1800 },
  { category: 'basketball', specification: { backPrint: 'none' }, unitPrice: 1400 },
  { category: 'basketball', specification: { backPrint: 'nameNumber' }, unitPrice: 1800 },
  { category: 'baseball', specification: { backPrint: 'none' }, unitPrice: 1400 },
  { category: 'baseball', specification: { backPrint: 'nameNumber' }, unitPrice: 1800 }
]

// 後方互換性のため既存型も保持
export type ProductType = 'custom' | 'uniform'

export type SpecificationOptions = {
  materials?: ('polyester' | 'cotton')[]
  printAreas?: ('front' | 'both')[]
  backProcessing?: ('none' | 'nameNumber')[]
}

export type Product = {
  id: string
  name: string
  price: number
  basePrice: number
  image: string
  description: string
  category: 'tshirt' | 'polo' | 'soccer' | 'basket' | 'baseball' | 'volleyball'
  productCategory: ProductCategory // 新しい価格計算用カテゴリ
  productType: ProductType
  colors: string[]
  sizes: string[]
  variants: ProductVariant[]
  specifications?: ProductSpecification
  availableSpecifications: SpecificationOptions
}

const colors = ['ホワイト', 'ブラック', 'ネイビー', 'レッド', 'ブルー']
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

// 価格計算ヘルパー関数
export function calculateProductPrice(product: Product, specification: ProductSpecification): number {
  try {
    const rule = pricingRules.find(r => 
      r.category === product.productCategory && 
      JSON.stringify(r.specification) === JSON.stringify(specification)
    )
    
    return rule ? rule.unitPrice : (product.basePrice || product.price)
  } catch (error) {
    console.warn('Price calculation error:', error)
    return product.basePrice || product.price
  }
}

// 価格計算（先生無料キャンペーン対応）
export function calculateTotalPrice(
  product: Product, 
  specification: ProductSpecification, 
  totalQuantity: number, 
  teacherCampaign: boolean = false
): { unitPrice: number; subtotal: number; discount: number; finalPrice: number } {
  try {
    const unitPrice = calculateProductPrice(product, specification)
    const subtotal = unitPrice * Math.max(0, totalQuantity)
    const discount = teacherCampaign ? unitPrice : 0
    const finalPrice = Math.max(0, subtotal - discount)
    
    return { unitPrice, subtotal, discount, finalPrice }
  } catch (error) {
    console.warn('Total price calculation error:', error)
    const fallbackPrice = product.basePrice || product.price
    const subtotal = fallbackPrice * Math.max(0, totalQuantity)
    return { 
      unitPrice: fallbackPrice, 
      subtotal, 
      discount: 0, 
      finalPrice: subtotal 
    }
  }
}

// 商品タイプ判定ヘルパー関数
export function getProductType(category: Product['category']): ProductType {
  return (category === 'tshirt' || category === 'polo') ? 'custom' : 'uniform'
}

// 新しい商品カテゴリ判定ヘルパー関数
export function getProductCategory(category: Product['category']): ProductCategory {
  switch (category) {
    case 'tshirt': return 'custom-tshirt'
    case 'polo': return 'custom-polo'
    case 'soccer': return 'soccer'
    case 'basket': return 'basketball'
    case 'baseball': return 'baseball'
    default: return 'custom-tshirt'
  }
}

// 利用可能な仕様オプション取得
export function getAvailableSpecifications(productType: ProductType): SpecificationOptions {
  if (productType === 'custom') {
    return {
      materials: ['polyester', 'cotton'],
      printAreas: ['front', 'both']
    }
  } else {
    return {
      backProcessing: ['none', 'nameNumber']
    }
  }
}

// 全色・全サイズの組み合わせでバリアントを生成
const generateVariants = (): ProductVariant[] => {
  const variants: ProductVariant[] = []
  colors.forEach(color => {
    sizes.forEach(size => {
      variants.push({ color, size, stock: 10 }) // 初期在庫10個
    })
  })
  return variants
}

const products: Product[] = [
  { 
    id: 'tshirt-class-6', 
    name: 'クラスTシャツ1', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT1.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-7', 
    name: 'クラスTシャツ2', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT2.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-8', 
    name: 'クラスTシャツ3', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT3.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-9', 
    name: 'クラスTシャツ4', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT4.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-10', 
    name: 'クラスTシャツ5', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT5.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-11', 
    name: 'クラスTシャツ6', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT7.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-12', 
    name: 'クラスTシャツ7', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT8.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-13', 
    name: 'クラスTシャツ8', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT9.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-7', 
    name: 'クラスTシャツ9', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT12.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-8', 
    name: 'クラスTシャツ10', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT14.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-9', 
    name: 'クラスTシャツ11', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT15.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-10', 
    name: 'クラスTシャツ12', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT16.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-11', 
    name: 'クラスTシャツ13', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT17.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-12', 
    name: 'クラスTシャツ14', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT18.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-13', 
    name: 'クラスTシャツ15', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT19.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-14', 
    name: 'クラスTシャツ16', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT20.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-kenshin-15', 
    name: 'クラスTシャツ17', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT21.png', 
    description: 'けんしんくんデザインのクラスTシャツ', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-18', 
    name: 'クラスTシャツ18', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT18.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-19', 
    name: 'クラスTシャツ19', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT19.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-20', 
    name: 'クラスTシャツ20', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT20.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },
  { 
    id: 'tshirt-class-21', 
    name: 'クラスTシャツ21', 
    price: 1480, 
    basePrice: 1480,
    image: '/クラT画像/クラスT21.png', 
    description: 'クラスTシャツデザイン', 
    category: 'tshirt',
    productCategory: getProductCategory('tshirt'),
    productType: getProductType('tshirt'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('tshirt'))
  },

  { 
    id: 'baseball-1', 
    name: 'ベースボールユニフォーム（タイプ1）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球1.png', 
    description: 'スタンダードなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-2', 
    name: 'ベースボールユニフォーム（タイプ2）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球2.png', 
    description: 'モダンなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-3', 
    name: 'ベースボールユニフォーム（タイプ3）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球3.png', 
    description: 'クラシックなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-4', 
    name: 'ベースボールユニフォーム（タイプ4）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球4.png', 
    description: 'プロフェッショナルなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-5', 
    name: 'ベースボールユニフォーム（タイプ5）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球5.png', 
    description: 'エレガントなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-6', 
    name: 'ベースボールユニフォーム（タイプ6）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球6.png', 
    description: 'クラシックなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-7', 
    name: 'ベースボールユニフォーム（タイプ7）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球7.png', 
    description: 'ダイナミックなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-8', 
    name: 'ベースボールユニフォーム（タイプ8）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球8.png', 
    description: 'スタイリッシュなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-9', 
    name: 'ベースボールユニフォーム（タイプ9）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球9.png', 
    description: 'アグレッシブなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-10', 
    name: 'ベースボールユニフォーム（タイプ10）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球10.png', 
    description: 'プロフェッショナルなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'baseball-11', 
    name: 'ベースボールユニフォーム（タイプ11）', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/野球11.png', 
    description: 'エレガントなベースボールユニフォーム', 
    category: 'baseball',
    productCategory: getProductCategory('baseball'),
    productType: getProductType('baseball'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('baseball'))
  },
  { 
    id: 'basket-1', 
    name: 'バスケT1', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ1.png', 
    description: 'スタンダードなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-2', 
    name: 'バスケT2', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ2.png', 
    description: 'クラシックなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-3', 
    name: 'バスケT3', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ3.png', 
    description: 'エレガントなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-4', 
    name: 'バスケT4', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ4.png', 
    description: 'モダンなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-5', 
    name: 'バスケT5', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ5.png', 
    description: 'プロフェッショナルなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-6', 
    name: 'バスケT6', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ6.png', 
    description: 'エレガントなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-7', 
    name: 'バスケT7', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ7.png', 
    description: 'ダイナミックなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-8', 
    name: 'バスケT8', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ8.png', 
    description: 'スタイリッシュなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-9', 
    name: 'バスケT9', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ9.png', 
    description: 'ダイナミックなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-10', 
    name: 'バスケT10', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ10.png', 
    description: 'アグレッシブなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-11', 
    name: 'バスケT11', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ11.png', 
    description: 'プロフェッショナルなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-12', 
    name: 'バスケT12', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ12.png', 
    description: 'モダンなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-13', 
    name: 'バスケT13', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ13.png', 
    description: 'スタイリッシュなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-14', 
    name: 'バスケT14', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ14.png', 
    description: 'クリエイティブなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-15', 
    name: 'バスケT15', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ15.png', 
    description: 'インパクトのあるバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-16', 
    name: 'バスケT16', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ16.png', 
    description: 'アーティスティックなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-17', 
    name: 'バスケT17', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ17.png', 
    description: 'ユニークなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-18', 
    name: 'バスケT18', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ18.png', 
    description: 'フューチャリスティックなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
  { 
    id: 'basket-19', 
    name: 'バスケT19', 
    price: 1580, 
    basePrice: 1580,
    image: '/images/バスケ19.png', 
    description: 'プレミアムなバスケットボールユニフォーム', 
    category: 'basket',
    productCategory: getProductCategory('basket'),
    productType: getProductType('basket'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('basket'))
  },
   { 
     id: 'soccer-2', 
    name: 'サッカーTシャツ2', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー2.png', 
    description: 'スタイリッシュなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-3', 
    name: 'サッカーTシャツ3', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー3.png', 
    description: 'クラシックなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-4', 
    name: 'サッカーTシャツ4', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー4.png', 
    description: 'モダンなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-5', 
    name: 'サッカーTシャツ5', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー5.png', 
    description: 'エレガントなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-7', 
    name: 'サッカーTシャツ7', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー7.png', 
    description: 'ダイナミックなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-1', 
    name: 'サッカーTシャツ1', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー1.png', 
    description: 'スタンダードなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-8', 
    name: 'サッカーTシャツ8', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー8.png', 
    description: 'アグレッシブなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-9', 
    name: 'サッカーTシャツ9', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー9.png', 
    description: 'プロフェッショナルなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-11', 
    name: 'サッカーTシャツ11', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー11.png', 
    description: 'エレガントなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-12', 
    name: 'サッカーTシャツ12', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー12.png', 
    description: 'ダイナミックなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-13', 
    name: 'サッカーTシャツ13', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー13.png', 
    description: 'スタイリッシュなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-14', 
    name: 'サッカーTシャツ14', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー14.jpeg', 
    description: 'モダンなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-15', 
    name: 'サッカーTシャツ15', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー15.PNG', 
    description: 'クラシックなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-16', 
    name: 'サッカーTシャツ16', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー16.png', 
    description: 'アーティスティックなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-17', 
    name: 'サッカーTシャツ17', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー17.png', 
    description: 'インパクトのあるデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-18', 
    name: 'サッカーTシャツ18', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー18.png', 
    description: 'フューチャリスティックなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-19', 
    name: 'サッカーTシャツ19', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー19.png', 
    description: 'ユニークなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-20', 
    name: 'サッカーTシャツ20', 
    price: 1680, 
    basePrice: 1680,
    image: '/クラT画像/サッカー20.png', 
    description: 'プレミアムなデザインのサッカーユニフォーム', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },
  { 
    id: 'soccer-dry', 
    name: 'ドライサッカーシャツ', 
    price: 1880, 
    basePrice: 1880,
    image: '/クラT画像/ドライサッカーシャツ.png', 
    description: '速乾性に優れたドライサッカーシャツ', 
    category: 'soccer',
    productCategory: getProductCategory('soccer'),
    productType: getProductType('soccer'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('soccer'))
  },

  { 
    id: 'polo-1', 
    name: 'ベーシックポロシャツ（タイプ1）', 
    price: 1800, 
    basePrice: 1800,
    image: '/polo-shirts/polo1.png',
    description: 'シンプルで使いやすいポロシャツ',
    category: 'polo',
    productCategory: getProductCategory('polo'),
    productType: getProductType('polo'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('polo'))
  },
  { 
    id: 'polo-2', 
    name: 'ベーシックポロシャツ（タイプ2）', 
    price: 1580, 
    basePrice: 1580,
    image: '/polo-shirts/polo2.png',
    description: 'エレガントなデザインのポロシャツ',
    category: 'polo',
    productCategory: getProductCategory('polo'),
    productType: getProductType('polo'),
    colors,
    sizes,
    variants: generateVariants(),
    availableSpecifications: getAvailableSpecifications(getProductType('polo'))
  }
]

export default products