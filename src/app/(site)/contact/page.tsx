'use client'

import BigTitle from '@/components/custom/BigTitle'
import ContactForm from '@/components/pages/contact/ContactForm'
import ContactRecipes from '@/components/pages/contact/ContactRecipes'
import ContactSubscribe from '@/components/pages/contact/ContactSubscribe'
import Image from 'next/image'

const ContactPage = () => {
	return (
		<main className='py-20'>
			<div className='container'>
				<BigTitle text='Contact us' className='text-center mb-20' />

				<div className='flex flex-col lg:flex-row gap-10 items-start mb-40'>
					{/* Left side: Chef Image */}
					<div className='w-full lg:w-1/3 relative flex justify-center lg:justify-start pt-10'>
						<div className='relative w-full aspect-square max-w-[400px] rounded-[30px] bg-linear-to-b from-transparent to-[#E7FAFE]'>
							<Image
								src='/Layer 1 1.png'
								alt='Chef'
								fill
								className='object-contain object-bottom scale-125 translate-y-4'
							/>
						</div>
					</div>

					{/* Right side: Form */}
					<div className='w-full lg:w-2/3'>
						<ContactForm />
					</div>
				</div>
			</div>

			<ContactSubscribe />

			<ContactRecipes />
		</main>
	)
}

export default ContactPage



