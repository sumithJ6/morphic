'use client'

import { useState } from 'react'
import { Plus, Edit, Trash } from 'lucide-react'
import { useStorage, type Product } from '@/lib/storage-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { toast } from 'sonner'

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStorage()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    indication: '',
    targetMarket: '',
    keyBenefits: ''
  })

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      indication: '',
      targetMarket: '',
      keyBenefits: ''
    })
    setEditingProduct(null)
  }

  const handleOpenChange = (open: boolean) => {
    setIsDialogOpen(open)
    if (!open) resetForm()
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: product.description,
      indication: product.indication,
      targetMarket: product.targetMarket,
      keyBenefits: product.keyBenefits
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id)
      toast.success('Product deleted')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingProduct) {
      updateProduct({ ...formData, id: editingProduct.id })
      toast.success('Product updated')
    } else {
      addProduct(formData)
      toast.success('Product added')
    }
    setIsDialogOpen(false)
  }

  return (
    <div className="container mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Product Catalog</h1>
          <p className="text-muted-foreground">
            Manage your pharmaceutical products and their details.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </DialogTitle>
                <DialogDescription>
                  Enter the details of the pharmaceutical product.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Product Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={e =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g., CardioVasc"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={e =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Brief overview of the product..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="indication">Indication</Label>
                    <Input
                      id="indication"
                      value={formData.indication}
                      onChange={e =>
                        setFormData({ ...formData, indication: e.target.value })
                      }
                      placeholder="e.g., Hypertension"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="targetMarket">Target Market</Label>
                    <Input
                      id="targetMarket"
                      value={formData.targetMarket}
                      onChange={e =>
                        setFormData({
                          ...formData,
                          targetMarket: e.target.value
                        })
                      }
                      placeholder="e.g., Brazil, Vietnam"
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="keyBenefits">Key Benefits</Label>
                  <Textarea
                    id="keyBenefits"
                    value={formData.keyBenefits}
                    onChange={e =>
                      setFormData({ ...formData, keyBenefits: e.target.value })
                    }
                    placeholder="List the main selling points..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">
                  {editingProduct ? 'Save Changes' : 'Add Product'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(product => (
          <Card key={product.id}>
            <CardHeader>
              <CardTitle className="flex justify-between items-start">
                <span>{product.name}</span>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleEdit(product)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    onClick={() => handleDelete(product.id)}
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>{product.indication}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {product.description || 'No description provided.'}
              </p>
              {product.targetMarket && (
                <div className="mt-4 text-xs font-semibold bg-secondary px-2 py-1 rounded w-fit">
                  {product.targetMarket}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        {products.length === 0 && (
          <div className="col-span-full text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            No products added yet. Click "Add Product" to get started.
          </div>
        )}
      </div>
    </div>
  )
}
