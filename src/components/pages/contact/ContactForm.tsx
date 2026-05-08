'use client'

import { Btn } from '@/components/custom/Btn'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

export default function ContactForm() {
	return (
		<form className='grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8'>
			{/* Name */}
			<div className='flex flex-col gap-3'>
				<label className='text-xs font-semibold uppercase tracking-widest text-black/60'>
					Name
				</label>
				<Input
					placeholder='Enter your name...'
					className='h-15 rounded-2xl border-black/10 px-5 text-sm'
				/>
			</div>

			{/* Email */}
			<div className='flex flex-col gap-3'>
				<label className='text-xs font-semibold uppercase tracking-widest text-black/60'>
					Email Address
				</label>
				<Input
					type='email'
					placeholder='Your email address...'
					className='h-15 rounded-2xl border-black/10 px-5 text-sm'
				/>
			</div>

			{/* Subject */}
			<div className='flex flex-col gap-3'>
				<label className='text-xs font-semibold uppercase tracking-widest text-black/60'>
					Subject
				</label>
				<Input
					placeholder='Enter subject...'
					className='h-15 rounded-2xl border-black/10 px-5 text-sm'
				/>
			</div>

			{/* Enquiry Type */}
			<div className='flex flex-col gap-3'>
				<label className='text-xs font-semibold uppercase tracking-widest text-black/60'>
					Enquiry Type
				</label>
				<Select>
					<SelectTrigger className='h-15 w-full rounded-2xl border-black/10 px-5 text-sm text-black/60'>
						<SelectValue placeholder='Advertising' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='advertising'>Advertising</SelectItem>
						<SelectItem value='support'>Support</SelectItem>
						<SelectItem value='feedback'>Feedback</SelectItem>
					</SelectContent>
				</Select>
			</div>

			{/* Message */}
			<div className='flex flex-col gap-3 md:col-span-2'>
				<label className='text-xs font-semibold uppercase tracking-widest text-black/60'>
					Messages
				</label>
				<Textarea
					placeholder='Enter your messages...'
					className='min-h-40 rounded-2xl border-black/10 p-5 text-sm'
				/>
			</div>

			<div className='md:col-span-2 mt-2'>
				<Btn text='Submit' size='lg' className='w-40' />
			</div>
		</form>
	)
}
