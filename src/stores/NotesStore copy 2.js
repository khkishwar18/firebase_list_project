import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/js/firebase";

export const useNotesStore = defineStore('notesStore', ()=>{
    const notes = ref([
    {id: 'id1', content:'First Note'},
    {id: 'id2', content:'Second Note'}
]);

const getNoteContentById = computed(() => {
    return (id) => {
      return notes.value.find((note) => note.id === id).content;
    };
  });

// const getNotes = async()=>{
// console.log('get notes from firebase');

// const querySnapshot = await getDocs(collection(db, 'notes'));
// querySnapshot.forEach((doc) => {
//   // doc.data() is never undefined for query doc snapshots
//   console.log(doc.id, " => ", doc.data());
// });

//}

 const getNotes = async () => {
    const querySnapshot = await getDocs(collection(db, 'notes'));
    querySnapshot.forEach((doc) => {
      let note = {
        id: doc.id,
        content: doc.data().content
      };
      notes.value.push(note);
    });
  };


const addNote = (noteContent) => {
  const currentDate = new Date().getTime().toString();
  const note ={
  id: currentDate,
  content: noteContent
  };
//notes.value.push(note); Below the Notes
notes.value.unshift(note);
};

const  deleteNote = (noteId)=>{
 notes.value = notes.value.filter((note)=> note.id != noteId)
};

const updateNote =  (id, content) => {
    const  index = notes.value.findIndex((note)=> note.id == id);
     notes.value[index].content = content;
  };

   const totalNotesCount = computed(() => {
    return notes.value.length;
  });
  const totalCharactersCount = computed(() => {
    let count = 0;
    for (let note of notes.value) {
      count += note.content.length;
    }
    return count;
  });


return {
   notes,
   addNote,
   deleteNote,
   updateNote,
   getNoteContentById,
   totalNotesCount,
   totalCharactersCount,
   getNotes
}; 

});


