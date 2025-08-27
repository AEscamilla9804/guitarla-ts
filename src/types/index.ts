export type GuitarData = {
    id: number
    name: string
    image: string
    description: string
    price: number
}

export type CartItem = GuitarData & {
    quantity: number
}