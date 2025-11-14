<script setup>
import { useNotesStore } from '@/stores/NotesStore';
import { computed, reactive } from 'vue';
import { RouterLink } from 'vue-router';
import DeleteNoteModal from './DeleteNoteModal.vue';

 const props = defineProps({
    note : {
        type: Object,
        required: true
    }
 });

 const notesStore = useNotesStore();

 const characterLength = computed(()=> {
    const noteLength = props.note.content.length;
  const description = noteLength > 1 ? 'characters' : 'character';
  return `${props.note.content.length} ${description}`;
 });
//const emit = defineEmits(['onDeleteClicked']);

const handleDeleteClick = ()=>{
modals.deleteModal= true;

  //notesStore.deleteNote(props.note.id);
    //emit('onDeleteClicked',props.note.id);
   //console.log('Handle Delete click!')

}
 const handleEditClick = () =>{
console.log('Edit Clicked')
 };
 const modals = reactive({
  deleteModal: false
 });
</script>

<template>
  <div class="card mb-4">
  <div class="card-content">
    <div class="content">
      {{ note.content }}
      <div class="has-text-right has-text-grey-light">
        <small>{{ note.date }}</small>
        <small> {{ characterLength }}</small>
      </div>
    </div>
  </div>
  <footer class="card-footer">
    <RouterLink :to="{name:'editNote', params: {id: note.id}}" class="card-footer-item" @click.prevent="handleEditClick">Edit</RouterLink>
    <a class="card-footer-item" @click.prevent="handleDeleteClick">Delete</a>
  </footer>
  <DeleteNoteModal  v-if="modals.deleteModal" v-model="modals.deleteModal" :noteId="note.id"/>
</div>  

</template>