<template>
   <div>Edit Note : {{ $route.params.id }}</div>

   <AddEditNote v-model="noteContent" ref="addEditNoteRef" bgColor="link" label="Edit Note">
    <template #button>
      <!--button class="button" @click.prevent="$router.back()">Cancel</button -->
       <!--button class="button" @click.prevent="$router.push({name: 'notes'})">Cancel</button -->
      <RouterLink class="button" :to="{ name: 'notes' }">Cancel</RouterLink>
      <!--button :disabled="!noteContent" class="button is-link is-warning" @click.prevent="addNote">Update Note Content</button -->
      <button :disabled="!noteContent" class="button is-link" @click.prevent="onNoteSave">Save Note</button>
    </template>

  </AddEditNote>
</template>
<script setup>
import { useRoute, useRouter } from 'vue-router';
import AddEditNote from '@/components/Notes/AddEditNote.vue';
import { ref } from 'vue';
import { useNotesStore } from '@/stores/NotesStore';

const noteContent = ref('');

const route = useRoute();
const router = useRouter();
const notesStore = useNotesStore();
noteContent.value = notesStore.getNoteContentById(route.params.id);
//noteContent.value = notesStore.getNoteContentById(route.params.id);

 const onNoteSave = () => {
    notesStore.updateNote(route.params.id, noteContent.value);
    router.push({ name: 'notes' });
  };


console.log(route.params.id)
</script>