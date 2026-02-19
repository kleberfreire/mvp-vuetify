<script setup></script>

<template>
  <v-container fluid height="100vh" class="pa-xs-4 pa-md-0">
    <v-row class="h-100">
      <v-col cols="12" md="6" lg="6" class="d-flex align-center justify-center bg-grey-lighten-4">
        <div>
          <v-img
            class="mx-auto mb-4"
            src="/public/unDraw/login-icon.svg"
            alt="Login Illustration"
            max-width="300"
          />
          <h1 class="text-center text-primary mb-2">Vue Maker</h1>
          <p class="text-center text-grey-darken-1">Sua plataforma de gerenciamento de estoque!</p>
        </div>
      </v-col>
      <v-col cols="12" md="6" lg="6" class="d-flex align-center justify-center">
        <div class="w-100 px-xs-10" style="max-width: 400px">
          <v-form @submit.prevent="">
            <h1 class="text-center text-primary mb-4">Login</h1>
            <div class="text-center text-grey-darken-1 mb-4">
              Preencha seus dados para acessar sua conta
            </div>
            <v-text-field
              label="Email"
              type="email"
              variant="outlined"
              required
              rounded="lg"
            ></v-text-field>
            <v-text-field
              label="Senha"
              type="password"
              variant="outlined"
              required
              rounded="lg"
            ></v-text-field>
            <v-btn class="mb-3" color="primary" block rounded="lg" size="large" type="submit"
              >Entrar</v-btn
            >

            <div class="text-center">ou</div>
            <v-btn
              class="mt-3"
              variant="outlined"
              block
              rounded="lg"
              size="large"
              :to="{ name: 'RegisterPage' }"
              >Registrar-se</v-btn
            >
          </v-form>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
