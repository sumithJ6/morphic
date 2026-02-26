'use client'

import { useState } from 'react'
import { useStorage } from '@/lib/storage-context'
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export default function EmailGeneratorPage() {
  const { products, apiKey, addEmail } = useStorage()
  const [loading, setLoading] = useState(false)
  const [generatedEmail, setGeneratedEmail] = useState('')

  const [formData, setFormData] = useState({
    recipientName: '',
    recipientRole: '',
    productId: '',
    market: '',
    tone: 'Professional'
  })

  const handleGenerate = async () => {
    if (!apiKey) {
      toast.error('Please configure your API Key in Settings first')
      return
    }
    if (!formData.productId) {
      toast.error('Please select a product')
      return
    }

    const product = products.find(p => p.id === formData.productId)
    if (!product) return

    setLoading(true)
    try {
      const prompt = `
        Write a B2B sales email for a pharmaceutical product.

        Product: ${product.name}
        Indication: ${product.indication}
        Description: ${product.description}
        Key Benefits: ${product.keyBenefits}
        Target Market for Email: ${formData.market}

        Recipient: ${formData.recipientName}, ${formData.recipientRole}

        Tone: ${formData.tone}

        The email should be professional, concise, and tailored to the market context.
        Include a clear call to action.
      `

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      )

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error.message || 'Failed to generate email')
      }

      const text = data.candidates?.[0]?.content?.parts?.[0]?.text
      if (text) {
        setGeneratedEmail(text)
        toast.success('Email generated successfully')
      } else {
        throw new Error('No content generated')
      }
    } catch (error: any) {
      console.error(error)
      toast.error(error.message || 'Failed to generate email')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = () => {
    if (!generatedEmail) return
    const product = products.find(p => p.id === formData.productId)

    addEmail({
      recipientName: formData.recipientName,
      recipientRole: formData.recipientRole,
      productName: product?.name || 'Unknown Product',
      content: generatedEmail,
      market: formData.market,
      tone: formData.tone
    })
    toast.success('Email saved to history')
  }

  return (
    <div className="container mx-auto grid gap-8 lg:grid-cols-2">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Email Generator</h1>
          <p className="text-muted-foreground">
            Create professional outreach emails tailored to your market.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Campaign Details</CardTitle>
            <CardDescription>
              Enter the recipient and context for the email.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="product">Select Product</Label>
              <Select
                value={formData.productId}
                onValueChange={val => setFormData({ ...formData, productId: val })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a product..." />
                </SelectTrigger>
                <SelectContent>
                  {products.map(p => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                  {products.length === 0 && (
                    <div className="p-2 text-sm text-muted-foreground">
                      No products found. Add one in Catalog.
                    </div>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recipientName">Recipient Name</Label>
                <Input
                  id="recipientName"
                  value={formData.recipientName}
                  onChange={e =>
                    setFormData({ ...formData, recipientName: e.target.value })
                  }
                  placeholder="Dr. Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="recipientRole">Role</Label>
                <Input
                  id="recipientRole"
                  value={formData.recipientRole}
                  onChange={e =>
                    setFormData({ ...formData, recipientRole: e.target.value })
                  }
                  placeholder="Purchasing Manager"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="market">Target Market</Label>
                <Input
                  id="market"
                  value={formData.market}
                  onChange={e =>
                    setFormData({ ...formData, market: e.target.value })
                  }
                  placeholder="e.g. Vietnam"
                />
              </div>
               <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select
                  value={formData.tone}
                  onValueChange={val => setFormData({ ...formData, tone: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Persuasive">Persuasive</SelectItem>
                    <SelectItem value="Friendly">Friendly</SelectItem>
                    <SelectItem value="Formal">Formal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={handleGenerate}
              disabled={loading || !formData.productId}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Generating...' : 'Generate Email'}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="space-y-8">
        <div className="hidden lg:block h-[88px]" />
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Generated Draft</CardTitle>
            <CardDescription>
              Review and edit the AI-generated email before sending.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <Textarea
              className="h-full min-h-[400px] resize-none font-mono text-sm"
              value={generatedEmail}
              onChange={e => setGeneratedEmail(e.target.value)}
              placeholder="Your generated email will appear here..."
            />
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline" onClick={() => setGeneratedEmail('')}>
              Clear
            </Button>
            <Button onClick={handleSave} disabled={!generatedEmail}>
              Save to History
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
