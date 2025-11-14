import { watch } from "vue";
export function useCharactersLimit(value, limit=50){
 watch(value, (newValue, oldValue)=> {
 if (newValue.length == limit) {
  alert(`Sorry! Not more than ${limit} Characters allowed!`);
 }
});
}