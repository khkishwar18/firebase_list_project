<script setup>
import { useAuthStore } from '@/stores/authStore';
import { useNotesStore } from '@/stores/NotesStore';
import {ref} from 'vue';
const showNavBarMenu = ref(false);

const authStore = useAuthStore();

const onLogout = ()=>{
authStore.logoutUser();
router.push({ name: 'auth' });
}
</script>

<template>
    <nav class="navbar is-warning" role="navigation" aria-label="main navigation" >
        <div class="container px-2">
             <div class="navbar-brand" >
    <RouterLink :to="{name:'notes'}" class="navbar-item is-size-4 is-family-monospace" >
       MyNotesList</RouterLink>

    <a role="button" class="navbar-burger" 
    :class="{'is-active': showNavBarMenu}"
    @click.prevent="showNavBarMenu = !showNavBarMenu"
    aria-label="menu" aria-expanded="false" data-target="navbarBasicExample">
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </a>
  </div>

  <div id="navbarBasicExample" 
   :class="{'is-active': showNavBarMenu}"
  class="navbar-menu">
    <div class="navbar-start" v-if="authStore.user.uid">
      <RouterLink :to="{name: 'notes'}" 
      active-class="is-active"
      class="navbar-item">Notes</RouterLink>
      <RouterLink :to="{name: 'stats'}"
      active-class="is-active"
      class="navbar-item">Stats</RouterLink>

      <div class="navbar-item has-dropdown is-hoverable">
        <a class="navbar-link">
          More
        </a>

        <div class="navbar-dropdown">
          <a class="navbar-item">
            About
          </a>
          <a class="navbar-item is-selected">
            Jobs
          </a>
          <a class="navbar-item">
            Contact
          </a>
          <hr class="navbar-divider">
          <a class="navbar-item">
            Report an issue
          </a>
        </div>
      </div>
    </div>

    <div class="navbar-end">
      <div class="navbar-item">
        <div class="buttons" v-if="authStore.user.uid">
          <a class="button is-primary">
            <strong>Contact</strong>
          </a>
          <a class="button is-light" @click.prevent="onLogout">
            Log Out {{ authStore.user.email }}
          </a>
        </div>
      </div>
    </div>
  </div>
        </div>
 
</nav>
</template>
<style scoped>
@media (max-width: 1023px){
    .navbar-menu {
        position: absolute;
        left: 0;
        right: 0;
    }
}
</style>