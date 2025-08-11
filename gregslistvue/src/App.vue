<script setup>
import Navbar from './components/Navbar.vue';
import { RouterView } from 'vue-router';

</script>

<template>
  <header>
    <Navbar />
  </header>
  <main>
    <RouterView/>
  </main>
  <footer class=" text-center">
    Made with <i class="mdi mdi-waveform text-primary"></i> by Shockwave
  </footer>
</template>

<style lang="scss">


</style>
