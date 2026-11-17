import { defineStore } from "pinia";
import { ref } from "vue";
import type { PageSchema } from "../types/schema";

export const useEditorStore=defineStore('editor',()=>{
  const schema=ref<PageSchema>({
    version:'1',
    components:[]
  })
  const selectedId=ref<string>()
  const history=ref<{
    past:PageSchema[]
    future:PageSchema[]
  }>({
    past:[],
    future:[]
  })
  
  const addCompoent=()=>{

  }
  const removeComponent=()=>{
    
  }
  const moveCompnent=()=>{

  }
  const updateComponentProps=()=>{

  }
  const loadSchema=()=>{

  }
  return{schema,selectedId,history,addCompoent,removeComponent,moveCompnent,updateComponentProps,loadSchema}
})