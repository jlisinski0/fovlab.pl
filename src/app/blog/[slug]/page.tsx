import { notFound } from 'next/navigation'
import Image from 'next/image'
import type { Metadata } from 'next'
import type { ComponentPropsWithoutRef } from 'react'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getPostBySlug } from '@/src/lib/blog'
import jedrzej from '@/public/img/jedrzej.jpg'

const SITE_URL = 'https://fovlab.pl'

const mdxComponents = {
	h2: (props: ComponentPropsWithoutRef<'h2'>) => <h2 className='text-xl sm:text-2xl font-bold text-white mt-10 mb-3 tracking-tight' {...props} />,
	p: (props: ComponentPropsWithoutRef<'p'>) => <p className='text-base text-white/85 leading-8 my-4' {...props} />,
	strong: (props: ComponentPropsWithoutRef<'strong'>) => <strong className='font-bold text-white' {...props} />,
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params
	const post = getPostBySlug(slug)

	if (!post) {
		return {
			title: 'Nie znaleziono wpisu | FovLab',
			description: 'Ten artykuł nie istnieje lub został przeniesiony.',
			robots: { index: false, follow: false },
		}
	}

	const url = `${SITE_URL}/blog/${post.slug}`
	const fullTitle = `${post.heading} | FovLab`

	return {
		title: fullTitle,
		description: post.description,
		alternates: { canonical: url },
		openGraph: {
			type: 'article',
			title: fullTitle,
			description: post.description,
			url,
			siteName: 'FovLab',
		},
		twitter: {
			card: 'summary_large_image',
			title: fullTitle,
			description: post.description,
		},
		robots: { index: true, follow: true },
	}
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	const post = getPostBySlug(slug)

	if (!post) {
		return notFound()
	}

	return (
		<article className='sectionClasses min-h-dvh'>
			<div className='divWrapper py-32 lg:py-40 text-white'>
				<header className='max-w-2xl mx-auto text-center space-y-4'>
					<h1 className='text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight'>{post.heading}</h1>
					<p className='max-w-xl mx-auto text-sm sm:text-base text-white/70 leading-relaxed'>{post.description}</p>
				</header>

				<div className='max-w-2xl mx-auto mt-14'>
					<div className='space-y-5 text-base text-white/85 leading-8'>
						<MDXRemote source={post.content} components={mdxComponents} />
					</div>

					<footer className='mt-14 pt-8 border-t border-white/15 flex items-center gap-4'>
						<Image className='w-16 h-16 rounded-full object-cover shrink-0 border border-white/15' src={jedrzej} alt='Zdjęcie profilowe Jędrzeja' />
						<div className='space-y-0.5'>
							<p className='text-sm font-medium text-white'>Jędrzej</p>
							<p className='text-xs text-white/60'>CEO - autor wpisu</p>
						</div>
					</footer>
				</div>
			</div>
		</article>
	)
}
