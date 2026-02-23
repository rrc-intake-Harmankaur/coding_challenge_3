import Joi, { ObjectSchema } from 'joi';

// Product operation schemas organized by request part
export const productSchemas: {
	create: {
		body: ObjectSchema;
	};
	update: {
		params: ObjectSchema;
		body: ObjectSchema;
	};
} = {
	// POST /products - Create new product
	create: {
		body: Joi.object({
			name: Joi.string()
				.min(2)
				.max(80)
				.required()
				.messages({
					'any.required': 'Product name is required',
					'string.empty': 'Product name cannot be empty',
					'string.min': 'Product name must be at least 2 characters',
					'string.max': 'Product name must be at most 80 characters',
				}),

			sku: Joi.string()
				.pattern(/^[A-Z]{3}[0-9]{4}$/)
				.required()
				.messages({
					'any.required': 'SKU is required',
					'string.empty': 'SKU cannot be empty',
					'string.pattern.base':
						'SKU must be 3 uppercase letters followed by 4 digits (e.g., ABC1234)',
				}),

			quantity: Joi.number()
				.integer()
				.min(0)
				.required()
				.messages({
					'any.required': 'Quantity is required',
					'number.base': 'Quantity must be a number',
					'number.integer': 'Quantity must be an integer',
					'number.min': 'Quantity cannot be negative',
				}),

			price: Joi.number()
				.positive()
				.precision(2)
				.required()
				.messages({
					'any.required': 'Price is required',
					'number.base': 'Price must be a number',
					'number.positive': 'Price must be a positive number',
				}),

			category: Joi.string()
				.valid('electronics', 'clothing', 'food', 'tools', 'other')
				.required()
				.messages({
					'any.required': 'Category is required',
					'any.only':
						"Category must be one of: electronics, clothing, food, tools, other",
				}),
		}),
	},

	// PUT /products/:id - Update existing product
	update: {
		params: Joi.object({
			id: Joi.string()
				.required()
				.messages({
					'any.required': 'Product ID is required',
					'string.empty': 'Product ID cannot be empty',
				}),
		}),

		body: Joi.object({
			name: Joi.string()
				.min(2)
				.max(80)
				.optional()
				.messages({
					'string.empty': 'Product name cannot be empty if provided',
					'string.min': 'Product name must be at least 2 characters',
					'string.max': 'Product name must be at most 80 characters',
				}),

			quantity: Joi.number()
				.integer()
				.min(0)
				.optional()
				.messages({
					'number.base': 'Quantity must be a number',
					'number.integer': 'Quantity must be an integer',
					'number.min': 'Quantity cannot be negative',
				}),

			price: Joi.number()
				.positive()
				.precision(2)
				.optional()
				.messages({
					'number.base': 'Price must be a number',
					'number.positive': 'Price must be a positive number',
				}),

			category: Joi.string()
				.valid('electronics', 'clothing', 'food', 'tools', 'other')
				.optional()
				.messages({
					'any.only':
						"Category must be one of: electronics, clothing, food, tools, other",
				}),
		}),
	},
};

