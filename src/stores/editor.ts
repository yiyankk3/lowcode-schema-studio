import { defineStore } from "pinia";
import { ref } from "vue";
import type { PageSchema,ComponentType } from "../types/schema";
import { createComponent } from "../config/componentConfig";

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
  
  const addComponent=(type:ComponentType,index?:number)=>{
    const list=schema.value.components
    // 非拖放：直接插入数组
    if(index==undefined){
      list.push(createComponent(type))
      return
    }
    // 拖放组件：会自动插入不完整的对象，需要先从数组中删除，再重新插入
    list.splice(index,1)
    list.splice(index,0,createComponent(type))
  }
  const removeComponent=()=>{
    
  }
  const moveComponent=()=>{

  }
  const updateComponentProps=()=>{

  }
  const loadSchema=()=>{

  }
  return{schema,selectedId,history,addComponent,removeComponent,moveComponent,updateComponentProps,loadSchema}
})