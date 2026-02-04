<template>
  <HeaderComponent />
  <main class="container">
    <router-view />
  </main>
</template>

<script>
import HeaderComponent from './components/HeaderComponent.vue'

export default {
  components: { HeaderComponent }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');

body {
  margin: 0;
  font-family: 'Inter', sans-serif;
  background-color: #f4f6f8;
  color: #1f2937;
}

.container {
  max-width: 1000px;
  margin: 40px auto;
  padding: 0 20px;
}
</style>
