import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
    slug: 'posts',
    admin: {
        useAsTitle: 'title',
    },
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true,
            label: {

                ru: 'Заголовок поста',
                en: 'Title of the post',
            }

        },
        {
            name: 'subtitle',
            type: 'text',
            required: true,
            label: {

                ru: 'Подзаголовок поста',
                en: 'Subtitle of the post',
            }

        },
        {
            name: 'author',
            type: 'text',
            required: true,
            label: {
                ru: 'Автор',
                en: 'Author',
            }
        },
        {
            name: 'date',
            type: 'date',
            required: true,
            label: {
                ru: 'Дата публикации',
                en: 'Published Date',
            }
        },
        {
            name: 'coverImage',
            type: 'upload',
            relationTo: 'media',
            required: true,
            label: {
                ru: 'Главное изображение (Обложка)',
                en: 'Cover Image',
            }
        },
        {
            name: 'content',
            type: 'blocks',
            label: {
                ru: 'Контент',
                en: 'Content',
            },
            blocks: [
                {
                    slug: 'heading',
                    fields: [
                        {
                            name: 'text',
                            type: 'text',
                            required: true,
                            label: 'Текст заголовка'
                        }
                    ]
                },
                {
                    slug: 'paragraph',
                    fields: [
                        {
                            name: 'text',
                            type: 'textarea',
                            required: true,
                            label: 'Текст абзаца'
                        }
                    ]
                },
                {
                    slug: 'image',
                    fields: [
                        {
                            name: 'image',
                            type: 'upload',
                            relationTo: 'media',
                            required: true,
                            label: 'Изображение'
                        },
                        {
                            name: 'caption',
                            type: 'text',
                            label: 'Подпись (необязательно)'
                        }
                    ]
                },
                {
                    slug: 'quote',
                    fields: [
                        {
                            name: 'text',
                            type: 'textarea',
                            required: true,
                            label: 'Текст цитаты'
                        },
                        {
                            name: 'author',
                            type: 'text',
                            label: 'Автор цитаты (необязательно)'
                        }
                    ]
                }
            ]
        }
    ],
}
