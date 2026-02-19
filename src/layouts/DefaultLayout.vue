<script setup>
const drawer = ref(false)
const items = [
  {
    title: 'Dashboard',
    to: { name: 'DashboardPage' },
    value: 'dashboard',
  },
  {
    title: 'Categorias',
    to: { name: 'CategoryPage' },
    value: 'category',
  },
  { title: 'Produtos', to: { name: 'ProductPage' }, value: 'product' },
]
</script>

<template>
  <v-layout>
    <v-app-bar color="primary" :elevation="2">
      <template v-slot:prepend>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
      </template>

      <v-app-bar-title>Meu Projeto Vuetify</v-app-bar-title>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer">
      <v-list-item title="My Application" subtitle="Vuetify"></v-list-item>
      <v-divider class="mb-2"></v-divider>
      <v-list>
        <v-list-item
          v-for="item in items"
          :key="item.value"
          :to="item.to"
          link
          :title="item.title"
        ></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main height="100dvh">
      <router-view></router-view>
    </v-main>
  </v-layout>
</template>
