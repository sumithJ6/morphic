import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Globe, BrainCircuit, LineChart, ShieldCheck, ArrowRight, Activity, TrendingUp, Download } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b justify-between">
        <Link className="flex items-center justify-center" href="/">
          <Activity className="h-6 w-6 text-primary" />
          <span className="ml-2 text-xl font-bold tracking-tighter">Emergent</span>
        </Link>
        <nav className="flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4 pt-2" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4 pt-2" href="#regions">
            Regions
          </Link>
          <Button asChild variant="default" size="sm">
            <Link href="/us">Enter Platform</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-24 md:py-32 lg:py-48 xl:py-56 bg-muted/50">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
                  AI-Powered Pharmaceutical <br className="hidden md:block"/> Intelligence Platform
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl lg:text-2xl mt-4">
                  Dominate your market with Global Insights, AI Competitor Analysis, and Launch Intelligence designed for Pharma leaders.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button size="lg" className="h-12 px-8" asChild>
                  <Link href="/us">Explore Markets <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8">
                  Request Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Value Props */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Unfair Advantage for Pharma</h2>
              <p className="text-muted-foreground mt-4 md:text-lg">Everything you need to launch faster, smarter, and with complete confidence.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-none shadow-none text-center bg-transparent">
                <CardHeader>
                  <Globe className="h-12 w-12 mx-auto text-primary mb-4" />
                  <CardTitle>Global Market Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">Track product lifecycles and historical launch data across regulated and emerging markets.</CardDescription>
                </CardContent>
              </Card>
              <Card className="border-none shadow-none text-center bg-transparent">
                <CardHeader>
                  <BrainCircuit className="h-12 w-12 mx-auto text-primary mb-4" />
                  <CardTitle>AI Competitor Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">Identify top competitors, predict upcoming launches, and analyze pricing trends instantly.</CardDescription>
                </CardContent>
              </Card>
              <Card className="border-none shadow-none text-center bg-transparent">
                <CardHeader>
                  <LineChart className="h-12 w-12 mx-auto text-primary mb-4" />
                  <CardTitle>Launch Intelligence</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">AI-driven launch timelines, demand forecasting, and optimized batch planning.</CardDescription>
                </CardContent>
              </Card>
              <Card className="border-none shadow-none text-center bg-transparent">
                <CardHeader>
                  <ShieldCheck className="h-12 w-12 mx-auto text-primary mb-4" />
                  <CardTitle>Regulatory Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">Track approval requirements and get auto-alerts for compliance changes by region.</CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Regions Snapshot */}
        <section id="regions" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 lg:grid-cols-2 items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Intelligence Across Every Border</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From highly regulated western markets to fast-growing emerging economies, Emergent tracks it all.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="space-y-2">
                    <h3 className="font-bold flex items-center"><span className="text-2xl mr-2">🇺🇸</span> US (Deep Dive)</h3>
                    <p className="text-sm text-muted-foreground">Comprehensive batch & SR tracking.</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold flex items-center"><span className="text-2xl mr-2">🇪🇺</span> Europe</h3>
                    <p className="text-sm text-muted-foreground">EMA regulatory alignment.</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold flex items-center"><span className="text-2xl mr-2">🇨🇦</span> Canada</h3>
                    <p className="text-sm text-muted-foreground">Health Canada insights.</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold flex items-center"><span className="text-2xl mr-2">🌍</span> Emerging Markets</h3>
                    <p className="text-sm text-muted-foreground">Saudi Arabia, South Africa, Thailand, Malaysia.</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                 {/* Feature Preview Cards */}
                <Card>
                  <CardHeader className="pb-2">
                    <TrendingUp className="h-6 w-6 text-primary mb-2" />
                    <CardTitle className="text-lg">Track Product Lifecycles</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Monitor strengths, dosage forms, and historical validations.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <BrainCircuit className="h-6 w-6 text-primary mb-2" />
                    <CardTitle className="text-lg">AI Competitor Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">"Top 5 competitors in US for this molecule identified."</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <Download className="h-6 w-6 text-primary mb-2" />
                    <CardTitle className="text-lg">Export to Excel Instantly</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Every module supports one-click .xlsx downloads for your team.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Signals */}
        <section className="w-full py-12 md:py-24 border-t">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <h2 className="text-2xl font-bold tracking-tighter mb-8">Trusted by data-driven pharmaceutical companies</h2>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-50 grayscale">
              {/* Mock Logos */}
              <div className="text-xl font-black">PharmaCorp</div>
              <div className="text-xl font-black">BioTech Global</div>
              <div className="text-xl font-black">MedInnovate</div>
              <div className="text-xl font-black">NovaTherapeutics</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Emergent Intelligence. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  )
}
