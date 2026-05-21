import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Prompt Cost Leak Detector — Find Hidden Costs in AI Prompt Chains",
  description: "Analyze prompt chains to identify unnecessary token usage, redundant calls, and cost optimization opportunities. Save money on your LLM API bills."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="23824c83-8271-45f5-a51a-effc28810cce"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
