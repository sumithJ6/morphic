'use client'

import { useState } from 'react'
import { Plus, Edit, Trash, Download } from 'lucide-react'
import { useStorage, type Product } from '@/lib/storage-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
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
import * as XLSX from 'xlsx'

const DOSAGE_FORMS = ['Tablets', 'Capsules', 'Liquid', 'Vials', 'IV Bags', 'Ampules']

export default function USDeepDivePage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStorage()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    strength: '',
    dosageForm: 'Tablets',
    historicalLaunchDate: '',
    latestLaunchDate: '',
    quantityProduced: 0,
    numberOfBatches: 0,
    srNo: '',
    validationStatus: 'Pending',
    batchSizeUnits: 'Eachs',
    batchSizeValue: 0
  })

  const resetForm = () => {
    setFormData({
      name: '',
      strength: '',
      dosageForm: 'Tablets',
      historicalLaunchDate: '',
      latestLaunchDate: '',
      quantityProduced: 0,
      numberOfBatches: 0,
      srNo: '',
      validationStatus: 'Pending',
      batchSizeUnits: 'Eachs',
      batchSizeValue: 0
    })
    setEditingProduct(null)
  }

  const handleOpenChange = (open: boolean) => {
    setIsDialogOpen(open)
    if (!open) resetForm()
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData(product)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this record?')) {
      deleteProduct(id)
      toast.success('Record deleted')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Quick validation
    if (!formData.name || !formData.strength) {
      toast.error('Product Name and Strength are required.')
      return
    }

    const payload = formData as Omit<Product, 'id'>

    if (editingProduct) {
      updateProduct({ ...payload, id: editingProduct.id })
      toast.success('Record updated')
    } else {
      addProduct(payload)
      toast.success('Record added')
    }
    setIsDialogOpen(false)
  }

  const handleExportExcel = () => {
    if (products.length === 0) {
      toast.error('No data to export.')
      return
    }

    // Format data for excel
    const excelData = products.map(p => ({
      'Product Name': p.name,
      'Strength': p.strength,
      'Dosage Form': p.dosageForm,
      'Historical Launch': p.historicalLaunchDate,
      'Latest Launch': p.latestLaunchDate,
      'Quantity Produced': p.quantityProduced,
      'Batches': p.numberOfBatches,
      'Batch Size': `${p.batchSizeValue} ${p.batchSizeUnits}`,
      'SR No': p.srNo,
      'Validation Status': p.validationStatus,
    }))

    const worksheet = XLSX.utils.json_to_sheet(excelData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'US_Market_Data')

    // Generate and download
    XLSX.writeFile(workbook, 'Emergent_US_Deep_Dive.xlsx')
    toast.success('Exported to Excel')
  }

  return (
    <div className="container mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">US Market Deep Dive</h1>
          <p className="text-muted-foreground">
            Track product lifecycles, manufacturing batches, and validations for the US region.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExportExcel}>
            <Download className="mr-2 h-4 w-4" /> Export to Excel
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Add Record
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>
                    {editingProduct ? 'Edit Record' : 'Add US Market Record'}
                  </DialogTitle>
                  <DialogDescription>
                    Enter detailed manufacturing and validation metrics.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  {/* Basic Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Product Name *</Label>
                      <Input
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Lisinopril"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Strength *</Label>
                      <Input
                        value={formData.strength}
                        onChange={e => setFormData({ ...formData, strength: e.target.value })}
                        placeholder="e.g., 10mg"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Dosage Form</Label>
                      <Select
                        value={formData.dosageForm}
                        onValueChange={v => setFormData({ ...formData, dosageForm: v as any })}
                      >
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {DOSAGE_FORMS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>SR No.</Label>
                      <Input
                        value={formData.srNo}
                        onChange={e => setFormData({ ...formData, srNo: e.target.value })}
                        placeholder="e.g., SR-2023-45B"
                      />
                    </div>
                  </div>

                  {/* Launch Dates */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Historical Launch Date</Label>
                      <Input
                        type="date"
                        value={formData.historicalLaunchDate}
                        onChange={e => setFormData({ ...formData, historicalLaunchDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Latest Launch Date</Label>
                      <Input
                        type="date"
                        value={formData.latestLaunchDate}
                        onChange={e => setFormData({ ...formData, latestLaunchDate: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Manufacturing Metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Qty Produced</Label>
                      <Input
                        type="number"
                        min="0"
                        value={formData.quantityProduced || ''}
                        onChange={e => setFormData({ ...formData, quantityProduced: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>No. of Batches</Label>
                      <Input
                        type="number"
                        min="0"
                        value={formData.numberOfBatches || ''}
                        onChange={e => setFormData({ ...formData, numberOfBatches: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Validation Status</Label>
                      <Select
                        value={formData.validationStatus}
                        onValueChange={v => setFormData({ ...formData, validationStatus: v as any })}
                      >
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Pass">Pass</SelectItem>
                          <SelectItem value="Fail">Fail</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Batch Sizing */}
                  <div className="grid grid-cols-2 gap-4 items-end">
                     <div className="space-y-2">
                      <Label>Batch Size Value</Label>
                      <Input
                        type="number"
                        min="0"
                        value={formData.batchSizeValue || ''}
                        onChange={e => setFormData({ ...formData, batchSizeValue: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Units</Label>
                      <Select
                        value={formData.batchSizeUnits}
                        onValueChange={v => setFormData({ ...formData, batchSizeUnits: v as any })}
                      >
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Eachs">Eachs (Units)</SelectItem>
                          <SelectItem value="Liters">Liters</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                </div>
                <DialogFooter>
                  <Button type="submit">
                    {editingProduct ? 'Save Changes' : 'Add Record'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Data Table */}
      <div className="border rounded-md">
        <div className="w-full overflow-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
              <tr>
                <th className="px-4 py-3 font-medium">Product / Strength</th>
                <th className="px-4 py-3 font-medium">Dosage Form</th>
                <th className="px-4 py-3 font-medium">SR No.</th>
                <th className="px-4 py-3 font-medium">Launch Dates</th>
                <th className="px-4 py-3 font-medium">Batches / Qty</th>
                <th className="px-4 py-3 font-medium">Validation</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                    No records found. Click "Add Record" to start tracking.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="font-medium text-foreground">{product.name}</div>
                      <div className="text-xs text-muted-foreground">{product.strength}</div>
                    </td>
                    <td className="px-4 py-3">{product.dosageForm}</td>
                    <td className="px-4 py-3 font-mono text-xs">{product.srNo || '-'}</td>
                    <td className="px-4 py-3 text-xs">
                      <div><span className="text-muted-foreground">Hist:</span> {product.historicalLaunchDate || '-'}</div>
                      <div><span className="text-muted-foreground">Latest:</span> {product.latestLaunchDate || '-'}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div><span className="text-muted-foreground">Count:</span> {product.numberOfBatches}</div>
                      <div><span className="text-muted-foreground">Total Qty:</span> {product.quantityProduced.toLocaleString()}</div>
                      <div><span className="text-muted-foreground">Size:</span> {product.batchSizeValue.toLocaleString()} {product.batchSizeUnits}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium
                        ${product.validationStatus === 'Pass' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : ''}
                        ${product.validationStatus === 'Fail' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : ''}
                        ${product.validationStatus === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : ''}
                      `}>
                        {product.validationStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(product)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(product.id)}>
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
