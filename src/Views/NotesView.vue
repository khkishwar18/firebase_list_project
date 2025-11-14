<script setup>
import { onMounted, ref } from "vue";
import SingleNote from "@/components/Notes/SingleNote.vue";
import { useNotesStore } from "@/stores/NotesStore";
import { storeToRefs } from "pinia";
import AddEditNote from "@/components/Notes/AddEditNote.vue";
import { useCharactersLimit } from "@/composables/useCharactersLimit";

const notesStore = useNotesStore();

//const newNoteRef = ref(null);
const addEditNoteRef = ref(null);
const { notes } = storeToRefs(notesStore);

const newNote = ref('');

onMounted(() => {
    notesStore.getNotes();
  });

const addNote = ()=>{
 notesStore.addNote(newNote.value);
 newNote.value ='';
 //newNoteRef.value.focus();
 addEditNoteRef.value.focusTextArea();
};

//  const deleteNote =(idToDelete) =>{
//    notes.value = notes.value.filter((note)=> note.id != idToDelete)
//   //console.log('Parent clicked',idToDelete)
//  };

useCharactersLimit(newNote);
</script>

<template>
  <AddEditNote v-model="newNote" ref="addEditNoteRef">
    <template #button>
      <button :disabled="!newNote" class="button is-link is-warning" @click.prevent="addNote">Add New Notes</button>
    </template>
  </AddEditNote>
   <progress class="progress is-large is-info" max="100" v-if="!notesStore.notesLoaded" />

  <template v-else>
    <SingleNote v-for="note in notes" :key="note.id" :note="note" />
  </template>

  <div class="has-text-centered py-6 is-size-5 has-text-grey-light is-family-monospace" v-if="!notes.length">
    No Notes Added here yet!!
  </div>
</template>