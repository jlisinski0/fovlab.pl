import BlogBlocks from './BlogBlocks'

export default function blog() {
	return (
		<section className='sectionClasses h-full relative overflow-hidden'>
			<div className='divWrapper py-60 w-full'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute -top-24 -right-20 h-full w-60 lg:w-96 rounded-full bg-gradient-to-tl from-indigo-main/100 via-main/35 to-transparent blur-3xl'
				/>
				<div className='flex flex-col justify-center items-center pb-5'>
					<h1 className='text-white text-4xl lg:text-6xl text-center font-manrope font-bold  max-w-100 lg:max-w-150'>Blog</h1>
				</div>
				<div className='flex w-full items-center justify-center mt-28'>
					<BlogBlocks />
				</div>
			</div>
		</section>
	)
}
