import { project } from "@/types/PortfolioType"
import PortfolioClient from "./PortfolioClient"

export async function generateStaticParams() {
  return project.map((p) => ({
    slug: p.slug,
  }))
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  return <PortfolioClient params={resolvedParams} />
}
