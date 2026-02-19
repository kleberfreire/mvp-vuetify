import { z } from 'zod'

// Schema de Login
export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email é obrigatório' })
    .email('Digite um email válido'),
  password: z
    .string({ required_error: 'Senha é obrigatória' })
    .min(6, 'A senha deve ter pelo menos 6 caracteres'),
})

// Schema de Registro
export const registerSchema = z
  .object({
    name: z
      .string({ required_error: 'Nome é obrigatório' })
      .min(3, 'O nome deve ter pelo menos 3 caracteres')
      .regex(/[^0-9]/, 'O nome não pode conter apenas números'),
    email: z
      .string({ required_error: 'Email é obrigatório' })
      .email('Digite um email válido'),
    password: z
      .string({ required_error: 'Senha é obrigatória' })
      .min(6, 'A senha deve ter pelo menos 6 caracteres')
      .regex(/[A-Z]/, 'A senha deve conter ao menos uma letra maiúscula')
      .regex(/[0-9]/, 'A senha deve conter ao menos um número'),
    confirmPassword: z.string({ required_error: 'Confirmação de senha é obrigatória' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })

// Schema de Produto
export const productSchema = z.object({
  name: z
    .string({ required_error: 'Nome do produto é obrigatório' })
    .min(3, 'O nome deve ter pelo menos 3 caracteres'),
  price: z
    .number({ required_error: 'Preço é obrigatório' })
    .positive('O preço deve ser maior que zero'),
  description: z
    .string()
    .min(10, 'A descrição deve ter pelo menos 10 caracteres')
    .optional(),
  category: z.string({ required_error: 'Categoria é obrigatória' }),
  inStock: z.boolean().default(true),
})

// Schema de Categoria
export const categorySchema = z.object({
  name: z
    .string({ required_error: 'Nome da categoria é obrigatório' })
    .min(2, 'O nome deve ter pelo menos 2 caracteres'),
  description: z.string().optional(),
})

// Schema de Perfil de Usuário
export const userProfileSchema = z.object({
  name: z
    .string({ required_error: 'Nome é obrigatório' })
    .min(3, 'O nome deve ter pelo menos 3 caracteres'),
  email: z
    .string({ required_error: 'Email é obrigatório' })
    .email('Digite um email válido'),
  phone: z
    .string()
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, 'Formato: (11) 98765-4321')
    .optional(),
  birthDate: z
    .string()
    .refine((date) => {
      const birthDate = new Date(date)
      const age = (new Date() - birthDate) / (365.25 * 24 * 60 * 60 * 1000)
      return age >= 18
    }, 'Você deve ter pelo menos 18 anos')
    .optional(),
})

// Schema de Endereço
export const addressSchema = z.object({
  zipCode: z
    .string({ required_error: 'CEP é obrigatório' })
    .regex(/^\d{5}-\d{3}$/, 'Formato: 12345-678'),
  street: z
    .string({ required_error: 'Rua é obrigatória' })
    .min(3, 'A rua deve ter pelo menos 3 caracteres'),
  number: z.string({ required_error: 'Número é obrigatório' }),
  complement: z.string().optional(),
  neighborhood: z
    .string({ required_error: 'Bairro é obrigatório' })
    .min(2, 'O bairro deve ter pelo menos 2 caracteres'),
  city: z
    .string({ required_error: 'Cidade é obrigatória' })
    .min(2, 'A cidade deve ter pelo menos 2 caracteres'),
  state: z
    .string({ required_error: 'Estado é obrigatório' })
    .length(2, 'Use a sigla do estado (ex: SP)'),
})

// Validações customizadas úteis
export const customValidations = {
  // CPF (brasileiro)
  cpf: z
    .string()
    .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'Formato: 123.456.789-00')
    .refine((cpf) => {
      // Adicione aqui a lógica de validação de CPF se necessário
      return true
    }, 'CPF inválido'),

  // CNPJ (brasileiro)
  cnpj: z
    .string()
    .regex(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/, 'Formato: 12.345.678/0001-90'),

  // Telefone celular brasileiro
  cellphone: z
    .string()
    .regex(/^\(\d{2}\) 9\d{4}-\d{4}$/, 'Formato: (11) 98765-4321'),

  // URL
  url: z.string().url('Digite uma URL válida'),

  // Senha forte
  strongPassword: z
    .string()
    .min(8, 'A senha deve ter pelo menos 8 caracteres')
    .regex(/[A-Z]/, 'Deve conter ao menos uma letra maiúscula')
    .regex(/[a-z]/, 'Deve conter ao menos uma letra minúscula')
    .regex(/[0-9]/, 'Deve conter ao menos um número')
    .regex(/[^A-Za-z0-9]/, 'Deve conter ao menos um caractere especial'),
}
