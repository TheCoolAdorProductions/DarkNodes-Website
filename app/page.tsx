import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Shield, Users, Star, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Component() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-slate-900 via-slate-800 to-green-900">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  Minecraft Java Edition Hosting
                </Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Free &amp; Paid Minecraft Server Hosting
                </h1>
                <p className="mx-auto max-w-[700px] text-slate-300 md:text-xl">
                  Experience lag-free Minecraft gameplay with our high-performance servers. Start free or upgrade to
                  premium for unlimited possibilities.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="https://discord.gg/pyTBJqGbDX">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Discord
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <Check className="h-4 w-4 text-green-400" />
                  No Credit Card Required
                </div>
                <div className="flex items-center gap-1">
                  <Check className="h-4 w-4 text-green-400" />
                  Instant Setup
                </div>
                <div className="flex items-center gap-1">
                  <Check className="h-4 w-4 text-green-400" />
                  24/7 Support
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-slate-800">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Why Choose DarkNodes?</h2>
                <p className="max-w-[900px] text-slate-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Built for Minecraft enthusiasts, by Minecraft enthusiasts. Our platform delivers unmatched performance
                  and reliability.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <Card className="bg-slate-900 border-slate-700">
                <CardHeader>
                  <Zap className="h-10 w-10 text-green-400" />
                  <CardTitle className="text-white">Lightning Fast</CardTitle>
                  <CardDescription className="text-slate-300">
                    NVMe SSD storage and high-performance CPUs ensure zero lag gameplay
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-slate-900 border-slate-700">
                <CardHeader>
                  <Shield className="h-10 w-10 text-green-400" />
                  <CardTitle className="text-white">DDoS Protection</CardTitle>
                  <CardDescription className="text-slate-300">
                    Enterprise-grade DDoS protection keeps your server online 24/7
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-slate-900 border-slate-700">
                <CardHeader>
                  <Users className="h-10 w-10 text-green-400" />
                  <CardTitle className="text-white">Easy Management</CardTitle>
                  <CardDescription className="text-slate-300">
                    Intuitive control panel with one-click mod installation and backups
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-800">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Trusted by Thousands</h2>
                <p className="max-w-[900px] text-slate-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Join the community of server owners who trust DarkNodes for their Minecraft hosting needs.
                </p>
              </div>
            </div>
            <div className="grid gap-6 mt-12 md:grid-cols-3 md:gap-8 max-w-5xl mx-auto">
              <Card className="bg-slate-900 border-slate-700">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 mb-4">
                    "DarkNodes has been incredible for our server. Zero downtime and amazing performance!"
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">MC</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">MinecraftPro</p>
                      <p className="text-slate-400 text-sm">Server Owner</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-700">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 mb-4">
                    "The free plan is perfect for small servers. Upgraded to premium and loving the extra features!"
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">CG</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">CraftGamer</p>
                      <p className="text-slate-400 text-sm">Community Leader</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-700">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 mb-4">
                    "Best Minecraft hosting I've used. The control panel is so easy to use and support is fantastic."
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">BM</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">BlockMaster</p>
                      <p className="text-slate-400 text-sm">Server Admin</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-900 to-green-800">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-white">
                  Ready to Start Your Server?
                </h2>
                <p className="max-w-[600px] text-green-100 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Join thousands of server owners who trust DarkNodes. Start free today and upgrade when you're ready.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="https://discord.gg/5xNvNmaZTu">
                  <Button size="lg" className="hover:bg-slate-100 bg-blue-600 text-white">
                    Discord
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-slate-800 bg-slate-900">
          <p className="text-xs text-slate-400">© 2024 DarkNodes. All rights reserved.</p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link href="#" className="text-xs hover:underline underline-offset-4 text-slate-400 hover:text-white">
              Terms of Service
            </Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4 text-slate-400 hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4 text-slate-400 hover:text-white">
              Status
            </Link>
            <Link
              href="https://discord.gg/5xNvNmaZTu"
              className="text-xs hover:underline underline-offset-4 text-slate-400 hover:text-white"
            >
              Discord
            </Link>
          </nav>
        </footer>
      </main>
    </div>
  )
}
