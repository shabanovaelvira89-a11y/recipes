import { Btn } from '@/components/custom/Btn'
import { Input } from '@/components/ui/input'
import Image from 'next/image'

export default function ContactNewsletter() {
	return (
		<section className='container my-40'>
			<div className='relative overflow-hidden bg-[#E7FAFE] rounded-[60px] px-10 py-20 text-center flex flex-col items-center'>
				{/* Background elements - using images if they exist, otherwise placeholders or CSS */}
				<div className='absolute left-0 bottom-0 pointer-events-none'>
					<Image
						src='/subscribe/bg-left.png'
						alt=''
						width={200}
						height={200}
						className='opacity-100'
						onError={(e) => (e.currentTarget.style.display = 'none')}
					/>
				</div>
				<div className='absolute right-0 bottom-0 pointer-events-none'>
					<Image
						src='/subscribe/bg-right.png'
						alt=''
						width={300}
						height={300}
						className='opacity-100'
						onError={(e) => (e.currentTarget.style.display = 'none')}
					/>
				</div>

				<h2 className='text-4xl md:text-5xl font-semibold tracking-tight mb-6 max-w-2xl'>
					Deliciousness to your inbox
				</h2>
				<p className='text-black/60 mb-12 max-w-2xl'>
					Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
					tempor incididunt ut labore et dolore magna aliqut enim ad minim
				</p>

				<div className='relative w-full max-w-md flex items-center bg-white rounded-3xl p-2'>
					<Input
						placeholder='Your email address...'
						className='border-none bg-transparent h-14 pl-6 focus-visible:ring-0'
					/>
					<Btn text='Subscribe' className='h-12 w-40' />
				</div>
			</div>
		</section>
	)
}
