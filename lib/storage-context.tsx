'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { generateId } from 'ai'

export type Product = {
  id: string
  name: string
  strength: string
  dosageForm: 'Tablets' | 'Capsules' | 'Liquid' | 'Vials' | 'IV Bags' | 'Ampules'
  historicalLaunchDate: string
  latestLaunchDate: string
  quantityProduced: number
  numberOfBatches: number
  srNo: string
  validationStatus: 'Pass' | 'Fail' | 'Pending'
  batchSizeUnits: 'Eachs' | 'Liters'
  batchSizeValue: number
  // Keep original fields for backward compatibility/other modules if needed
  description?: string
  indication?: string
  targetMarket?: string
  keyBenefits?: string
}

export type Email = {
  id: string
  recipientName: string
  recipientRole: string
  productName: string
  content: string
  market: string
  tone: string
  createdAt: string
}

type StorageContextType = {
  products: Product[]
  emails: Email[]
  apiKey: string | null
  addProduct: (product: Omit<Product, 'id'>) => void
  updateProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  addEmail: (email: Omit<Email, 'id' | 'createdAt'>) => void
  setApiKey: (key: string | null) => void
  clearAllData: () => void
}

const StorageContext = createContext<StorageContextType | undefined>(undefined)

const STORAGE_KEY_PRODUCTS = 'emergent_products_v2'
const STORAGE_KEY_EMAILS = 'emergent_emails_v2'
const STORAGE_KEY_API_KEY = 'emergent_api_key_v2'

export function StorageProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [emails, setEmails] = useState<Email[]>([])
  const [apiKey, setApiKeyState] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem(STORAGE_KEY_PRODUCTS)
    const savedEmails = localStorage.getItem(STORAGE_KEY_EMAILS)
    const savedApiKey = localStorage.getItem(STORAGE_KEY_API_KEY)

    if (savedProducts) setProducts(JSON.parse(savedProducts))
    if (savedEmails) setEmails(JSON.parse(savedEmails))
    if (savedApiKey) setApiKeyState(savedApiKey)
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products))
    }
  }, [products, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY_EMAILS, JSON.stringify(emails))
    }
  }, [emails, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      if (apiKey) {
        localStorage.setItem(STORAGE_KEY_API_KEY, apiKey)
      } else {
        localStorage.removeItem(STORAGE_KEY_API_KEY)
      }
    }
  }, [apiKey, isLoaded])

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = { ...productData, id: generateId() }
    setProducts(prev => [newProduct, ...prev])
  }

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev =>
      prev.map(p => (p.id === updatedProduct.id ? updatedProduct : p))
    )
  }

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const addEmail = (emailData: Omit<Email, 'id' | 'createdAt'>) => {
    const newEmail: Email = {
      ...emailData,
      id: generateId(),
      createdAt: new Date().toISOString()
    }
    setEmails(prev => [newEmail, ...prev])
  }

  const setApiKey = (key: string | null) => {
    setApiKeyState(key)
  }

  const clearAllData = () => {
    setProducts([])
    setEmails([])
    setApiKeyState(null)
    localStorage.removeItem(STORAGE_KEY_PRODUCTS)
    localStorage.removeItem(STORAGE_KEY_EMAILS)
    localStorage.removeItem(STORAGE_KEY_API_KEY)
  }

  return (
    <StorageContext.Provider
      value={{
        products,
        emails,
        apiKey,
        addProduct,
        updateProduct,
        deleteProduct,
        addEmail,
        setApiKey,
        clearAllData
      }}
    >
      {children}
    </StorageContext.Provider>
  )
}

export function useStorage() {
  const context = useContext(StorageContext)
  if (context === undefined) {
    throw new Error('useStorage must be used within a StorageProvider')
  }
  return context
}
