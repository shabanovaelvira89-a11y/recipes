import type { CollectionConfig } from 'payload'

export const Recipes: CollectionConfig = {
    slug: 'recipes',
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
                ru: 'Название рецепта',
                en: 'Recipe Title',
            }
        },
        {
            name: 'category',
            type: 'text',
            required: true,
            label: {
                ru: 'Категория',
                en: 'Category',
            }
        },
        {
            name: 'desc',
            type: 'textarea',
            required: true,
            label: {
                ru: 'Описание',
                en: 'Description',
            }
        },
        {
            name: 'image',
            type: 'upload',
            relationTo: 'media',
            label: {
                ru: 'Изображение (Загрузка)',
                en: 'Image Upload',
            }
        },
        {
            name: 'imageUrl',
            type: 'text',
            label: {
                ru: 'Ссылка на изображение (Альтернатива)',
                en: 'Image URL (Alternative)',
            }
        },
        {
            name: 'cookTime',
            type: 'number',
            required: true,
            label: {
                ru: 'Время приготовления (мин)',
                en: 'Cook Time (mins)',
            }
        },
        {
            name: 'prepTime',
            type: 'number',
            required: true,
            label: {
                ru: 'Время подготовки (мин)',
                en: 'Prep Time (mins)',
            }
        },
        // Nutrition Info
        {
            name: 'calories',
            type: 'number',
            label: 'Калории (kcal)',
        },
        {
            name: 'totalFat',
            type: 'number',
            label: 'Жиры (g)',
        },
        {
            name: 'protein',
            type: 'number',
            label: 'Белки (g)',
        },
        {
            name: 'carbohydrates',
            type: 'number',
            label: 'Углеводы (g)',
        },
        {
            name: 'cholesterol',
            type: 'number',
            label: 'Холестерин (mg)',
        },
        // Ingredients List
        {
            name: 'ingredients',
            type: 'array',
            label: {
                ru: 'Ингредиенты',
                en: 'Ingredients',
            },
            fields: [
                {
                    name: 'name',
                    type: 'text',
                    required: true,
                    label: 'Название ингредиента'
                },
                {
                    name: 'isReady',
                    type: 'checkbox',
                    defaultValue: false,
                    label: 'Готово по умолчанию'
                }
            ]
        },
        // Instructions List
        {
            name: 'instructions',
            type: 'array',
            label: {
                ru: 'Инструкции (Шаги)',
                en: 'Instructions (Steps)',
            },
            fields: [
                {
                    name: 'step',
                    type: 'number',
                    required: true,
                    label: 'Номер шага'
                },
                {
                    name: 'title',
                    type: 'text',
                    required: true,
                    label: 'Заголовок шага'
                },
                {
                    name: 'desc',
                    type: 'array',
                    label: 'Пункты шага (Описание)',
                    fields: [
                        {
                            name: 'text',
                            type: 'textarea',
                            required: true,
                            label: 'Текст пункта'
                        }
                    ]
                }
            ]
        },
        // Author Group
        {
            name: 'authorName',
            type: 'text',
            required: true,
            label: 'Имя автора',
            defaultValue: 'John Smith'
        },
        {
            name: 'authorImage',
            type: 'text',
            label: 'Аватар автора (URL)',
            defaultValue: '/hero/avatar.jpg'
        },
        {
            name: 'publishDate',
            type: 'text',
            label: 'Дата публикации',
            defaultValue: '15 March 2022'
        }
    ],
}
