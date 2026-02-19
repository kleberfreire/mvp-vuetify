<script setup>
const items = Array.from({ length: 100 }, (_, i) => ({
  name: 'African Elephant' + (i + 1),
  species: 'Loxodonta africana' + (i + 1),
  diet: 'Herbivore' + (i + 1),
  habitat: 'Savanna, Forests' + (i + 1),
}))
</script>
<template>
  <ContainerDefault>
    <div class="d-flex justify-space-between">
      <h1 class="">Categoria</h1>
      <v-btn color="primary" class="" append-icon="$plus">Adicionar Categoria</v-btn>
    </div>
    <v-data-table :items="items"></v-data-table>
  </ContainerDefault>
</template>
