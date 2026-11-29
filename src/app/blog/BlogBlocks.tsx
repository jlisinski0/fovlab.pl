import Image from 'next/image'
import Link from 'next/link'

import { blogBlocksItems } from '@/src/data/blog'

function formatDate(dateString: string) {
	return new Intl.DateTimeFormat('pl-PL', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	}).format(new Date(dateString))
}

export default function BlogBlocks() {
	return (
		<div className='flex flex-row flex-wrap justify-center gap-10 w-full max-w-6xl px-4'>
			{blogBlocksItems.map(({ id, heading, img, alt, href, description, date }) => (
				<Link
					key={id}
					href={href}
					className='bg-white/10 backdrop-blur-2xl w-full sm:w-120 rounded-2xl border border-white/15 text-white overflow-hidden hover:scale-105 duration-300 transition-transform cursor-pointer'>
					<Image className='w-full h-65 object-cover' src={img} alt={alt} />
					<div className='p-6 space-y-1.5'>
						<time dateTime={date} className='block text-xs text-white/50'>
							{formatDate(date)}
						</time>
						<h2 className='text-base font-semibold tracking-tight'>{heading}</h2>
						<p className='text-sm text-white/65 line-clamp-2'>{description}</p>
					</div>
				</Link>
			))}
		</div>
	)
}
