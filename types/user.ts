export interface User {
  id: string
  email: string
  name?: string | null
  image?: string | null
  emailVerified?: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface Favorite {
  id: string
  userId: string
  songId: string
  createdAt: Date
}

export interface UserWithFavorites extends User {
  favorites: Favorite[]
}
