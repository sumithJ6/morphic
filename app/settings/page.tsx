'use client'

import { useState, useEffect } from 'react'
import { useStorage } from '@/lib/storage-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { toast } from 'sonner'

export default function SettingsPage() {
  const { apiKey, setApiKey, clearAllData } = useStorage()
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    if (apiKey) {
      setInputValue(apiKey)
    }
  }, [apiKey])

  const handleSave = () => {
    setApiKey(inputValue)
    toast.success('API Key saved successfully')
  }

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      clearAllData()
      setInputValue('')
      toast.success('All data cleared')
    }
  }

  return (
    <div className="container max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your API keys and data preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Configuration</CardTitle>
          <CardDescription>
            Enter your Google Gemini API Key to enable the Email Generator.
            You can get a free key from Google AI Studio.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="api-key">Google Gemini API Key</Label>
            <Input
              id="api-key"
              type="password"
              placeholder="AIzaSy..."
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave}>Save Key</Button>
        </CardFooter>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Clear all your stored products, emails, and settings from this browser.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            This action will remove all local data. Make sure you have backed up any important information.
          </p>
          <Button variant="destructive" onClick={handleClear}>
            Clear All Data
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
