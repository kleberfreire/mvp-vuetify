<script setup>
const items = Array.from({ length: 100 }, (_, i) => ({
  name: 'Product ' + (i + 1),
  category: 'Category ' + (i + 1),
  price: '$' + (i + 1) * 10,
  stock: (i + 1) * 5,
}))
</script>
<template>
  <ContainerDefault>
    <div class="d-flex justify-space-between">
      <h1 class="">Produto</h1>
      <v-btn color="primary" class="" append-icon="$plus">Adicionar Produto</v-btn>
    </div>
    <v-data-table :items="items"></v-data-table>
  </ContainerDefault>
</template>
