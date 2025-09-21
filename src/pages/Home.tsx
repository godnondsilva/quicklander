import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Sparkles, Settings, Copy, Monitor } from "lucide-react";

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm border bg-muted/50 mb-8">
            <Sparkles className="h-4 w-4 mr-2" />
            Professional AI prompt engineering
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6 text-foreground">
            Build stunning landing pages{" "}
            <span className="text-primary">in seconds</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            We handle the complex prompt engineering so you don't have to. Get
            expertly crafted prompts that deliver professional results with any
            AI tool.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-base">
              <Link to="/generate">
                Start Generating
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-base" asChild>
              <Link to="/templates">View Templates</Link>
            </Button>
          </div>
        </div>

        {/* Background gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-blue-50 via-transparent to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20" />
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">
              Everything you need to get started
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional prompt engineering that eliminates guesswork and
              delivers consistent results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Settings className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Community-Driven</CardTitle>
                <CardDescription>
                  Built by developers, for developers. Open-source templates and
                  features contributed by the community. No vendor lock-in,
                  completely free.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Copy className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Expert Prompt Engineering</CardTitle>
                <CardDescription>
                  Get professionally crafted, detailed prompts optimized for
                  ChatGPT, Claude, and other AI tools. No prompt engineering
                  skills needed.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Monitor className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Zero Backend Required</CardTitle>
                <CardDescription>
                  No APIs, no servers, no databases. Everything runs locally in
                  your browser. Your data stays private and you can use it
                  offline.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">
              How it works
            </h2>
            <p className="text-lg text-muted-foreground">
              Three simple steps to your perfect landing page
            </p>
          </div>

          <div className="space-y-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-semibold">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Configure Your Sections
                </h3>
                <p className="text-muted-foreground">
                  Select the sections you want - hero, features, pricing,
                  testimonials, and more. Customize each section with your
                  specific requirements and preferences.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-semibold">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Get Professional Prompt
                </h3>
                <p className="text-muted-foreground">
                  Receive a meticulously engineered prompt with all your
                  specifications. Our prompts are battle-tested for maximum AI
                  comprehension and output quality.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-semibold">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Create with AI
                </h3>
                <p className="text-muted-foreground">
                  Copy the prompt and use it with your favorite AI tool. Get a
                  professional, responsive landing page ready to deploy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">
            Ready to get started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Create your first expertly engineered prompt in under a minute
          </p>
          <Button asChild size="lg" className="text-base">
            <Link to="/generate">
              Start Building Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
