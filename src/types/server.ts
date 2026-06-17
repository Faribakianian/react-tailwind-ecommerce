export interface IProduct {
   
  id: string
  title: string
  price: number
  description: string
  category: string
  image1: string
  imagehover?:string
  rating: IProductRating
  
}

export interface IProductRating {
  rate: number
  count: number
}
