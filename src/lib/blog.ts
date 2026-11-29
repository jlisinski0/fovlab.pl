import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const BLOG_DIR = path.join(process.cwd(), 'src/content/blog')

export type BlogPost = {
	heading: string
	description: string
	slug: string
	content: string
}

export function getPostBySlug(slug: string): BlogPost | null {
	const filePath = path.join(BLOG_DIR, `${slug}.mdx`)

	if (!fs.existsSync(filePath)) {
		return null
	}

	const rawFile = fs.readFileSync(filePath, 'utf8')
	const { data, content } = matter(rawFile)

	return {
		heading: String(data.heading ?? ''),
		description: String(data.description ?? ''),
		slug: String(data.slug ?? slug),
		content,
	}
}
