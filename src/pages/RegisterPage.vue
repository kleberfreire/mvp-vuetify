<script setup>
import { z } from 'zod'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm, useField } from 'vee-validate'

const registerSchema = toTypedSchema(
  z
    .object({
      name: z
        .string({ required_error: 'Nome é obrigatório' })
        .min(3, 'O nome deve ter pelo menos 3 caracteres'),
      email: z.email('Digite um email válido'),
      password: z
        .string({ required_error: 'Senha é obrigatória' })
        .min(6, 'A senha deve ter pelo menos 6 caracteres'),
      confirmPassword: z.string({ required_error: 'Confirmação de senha é obrigatória' }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'As senhas não coincidem',
      path: ['confirmPassword'],
    }),
)

const { handleSubmit, errors, setFieldError } = useForm({
  validationSchema: registerSchema,
  initialValues: {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
})

const { value: name, errorMessage: nameError } = useField('name')
const { value: email, errorMessage: emailError } = useField('email')
const { value: password, errorMessage: passwordError } = useField('password')
const { value: confirmPassword, errorMessage: confirmPasswordError } = useField('confirmPassword')

const submit = handleSubmit((values) => {
  alert(JSON.stringify(values, null, 2))
})
</script>

<template>
  <v-container fluid height="100vh" class="pa-xs-4 pa-md-0">
    <v-row class="h-100">
      <v-col cols="12" md="6" lg="6" class="d-flex align-center justify-center bg-grey-lighten-4">
        <div>
          <v-img
            class="mx-auto mb-4"
            src="/public/unDraw/register-icon.svg"
            alt="Register Illustration"
            max-width="300"
            width="100vw"
          />
          <h1 class="text-center text-primary mb-2">Vue Maker</h1>
          <p class="text-center text-grey-darken-1">Fácil, rápido e gratuito!</p>
        </div>
      </v-col>
      <v-col cols="12" md="6" lg="6" class="d-flex align-center justify-center">
        <div class="w-100 px-xs-10" style="max-width: 400px">
          <v-form @submit.prevent="submit" ref="form" class="d-flex flex-column ga-4">
            <h1 class="text-center text-primary mb-4">Faça seu cadastro</h1>
            <div class="text-center text-grey-darken-1 mb-4">
              Preencha seus dados para criar sua conta
            </div>
            <div class="d-flex flex-column ga-4">
              <v-text-field
                label="Nome Completo"
                type="text"
                variant="outlined"
                rounded="lg"
                v-model="name"
                :error-messages="nameError"
                autocomplete="off"
              ></v-text-field>
              <v-text-field
                label="Email"
                type="email"
                variant="outlined"
                rounded="lg"
                v-model="email"
                :error-messages="emailError"
                autocomplete="off"
              ></v-text-field>
              <v-text-field
                label="Senha"
                type="password"
                variant="outlined"
                rounded="lg"
                v-model="password"
                :error-messages="passwordError"
                autocomplete="new-password"
              ></v-text-field>
              <v-text-field
                label="Confirmar Senha"
                type="password"
                variant="outlined"
                rounded="lg"
                v-model="confirmPassword"
                :error-messages="confirmPasswordError"
                autocomplete="new-password"
              ></v-text-field>
            </div>
            <v-btn class="mb-3" color="primary" block rounded="lg" size="large" type="submit"
              >Registrar-se</v-btn
            >

            <!-- <div class="text-center">ou</div> -->
            <v-btn
              class="mt-3"
              variant="outlined"
              block
              rounded="lg"
              size="large"
              @click="$router.back()"
              >Voltar</v-btn
            >
          </v-form>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
