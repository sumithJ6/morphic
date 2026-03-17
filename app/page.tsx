'use client'

import Link from 'next/link'
import { useStorage } from '@/lib/storage-context'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Plus, Mail, Package } from 'lucide-react'

export default function DashboardPage() {
  const { products, emails } = useStorage()

  return (
    <div className="container mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your pharmaceutical marketing activities.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground">
              Active pharmaceutical products
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Emails Generated
            </CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emails.length}</div>
            <p className="text-xs text-muted-foreground">
              Total outreach drafts created
            </p>
          </CardContent>
        </Card>
        <Card className="flex flex-col justify-between">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button asChild size="sm" className="w-full">
              <Link href="/products">
                <Plus className="mr-2 h-4 w-4" /> Add Product
              </Link>
            </Button>
            <Button asChild size="sm" variant="secondary" className="w-full">
              <Link href="/email-generator">
                <Mail className="mr-2 h-4 w-4" /> New Email
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Recent Emails</h2>
        {emails.length === 0 ? (
          <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed text-muted-foreground">
            No emails generated yet. Start by creating a new campaign.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {emails.slice(0, 6).map(email => (
              <Card key={email.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-base truncate">
                    To: {email.recipientName}
                  </CardTitle>
                  <CardDescription className="truncate">
                    {email.recipientRole} • {email.market}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {email.content}
                  </p>
                </CardContent>
                <CardFooter>
                  <div className="text-xs text-muted-foreground w-full flex justify-between">
                    <span>{new Date(email.createdAt).toLocaleDateString()}</span>
                    <span className="font-medium">{email.productName}</span>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
