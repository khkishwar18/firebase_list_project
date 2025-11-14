<script setup>
import Navbar from './components/Layout/Navbar.vue';
import { useAuthStore } from './stores/authStore';
//import { useNotesStore } from './stores/NotesStore';
import { onMounted } from 'vue';

//const notesStore = useNotesStore();

   const authStore = useAuthStore();
onMounted(() => {
   // notesStore.getNotes();
   authStore.init();
  });

</script>

<template>
  <Navbar />
  <div class="container px-2">
    <RouterView />
  </div>
</template>
<style>
@import 'bulma/css/bulma.min.css';
</style>