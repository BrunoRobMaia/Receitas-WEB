<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";
import NavBar from "@/components/NavBar.vue";
import { Toaster } from "vue-sonner";

const auth = useAuthStore();
</script>

<template>
  <div>
    <NavBar v-if="auth.isAutenticado" />
    <main :class="auth.isAutenticado ? 'com-nav' : ''">
      <RouterView />
    </main>
    <Toaster richColors position="top-right" />
  </div>
</template>

<style scoped>
.com-nav {
  padding-top: 70px;
}
</style>
