
import { MarketingNav } from "@/components/marketing/nav"
import { ShieldCheck, Lock, Eye, Key, Database, FileCheck, Info } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function HIPAAAndSecurityPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="pt-32 pb-24 max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <ShieldCheck className="h-4 w-4" />
            <span>Healthcare-First Security</span>
          </div>
          <h1 className="font-headline text-4xl lg:text-5xl font-extrabold text-primary mb-6">
            HIPAA-Conscious & Secure Infrastructure
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We prioritize the privacy of your patients and the security of your clinic's data through advanced encryption and robust access controls.
          </p>
        </div>

        <Alert className="mb-12 bg-secondary/50 border-secondary">
          <Info className="h-4 w-4 text-primary" />
          <AlertTitle className="text-primary font-bold">Important Notice</AlertTitle>
          <AlertDescription className="text-muted-foreground">
            ChiroProxy provides a HIPAA-ready architecture and BAA-supported deployment options. Always consult with your compliance officer to ensure your clinic's specific workflows meet all regulatory requirements.
          </AlertDescription>
        </Alert>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {[
            {
              title: "Encryption in Transit",
              description: "All data sent between your patients and your clinic website is encrypted using industry-standard TLS protocols.",
              icon: Lock
            },
            {
              title: "Encryption at Rest",
              description: "Your data is stored in encrypted databases with restricted access, ensuring long-term security.",
              icon: Database
            },
            {
              title: "Role-Based Access Control",
              description: "Granular permissions allow you to control exactly who in your clinic can see patient forms and leads.",
              icon: Eye
            },
            {
              title: "Secure Form Handling",
              description: "Intake forms are processed through secure gateways designed to prevent data leaks and unauthorized access.",
              icon: Key
            },
            {
              title: "Audit Logs",
              description: "Track every access and modification to sensitive data within your clinic dashboard for full accountability.",
              icon: FileCheck
            },
            {
              title: "Secure Hosting",
              description: "Our multi-tenant architecture is hosted on world-class, SOC 2 compliant data centers.",
              icon: ShieldCheck
            }
          ].map((item, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border">
          <h2 className="text-3xl font-bold text-primary mb-6">AI & Compliance</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Our AI tools are designed for administrative support and patient education only. 
          </p>
          <ul className="space-y-4">
            {[
              "AI does not diagnose medical conditions.",
              "AI does not prescribe treatments or provide medical advice.",
              "AI outputs are strictly for content generation, intake summaries, and administrative efficiency.",
              "All AI-generated content should be reviewed by a qualified healthcare professional before publication."
            ].map((rule, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent mt-1 shrink-0" />
                <span className="text-foreground">{rule}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
