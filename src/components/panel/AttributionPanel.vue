<template>
  <div v-if="selectedComponent">
    <p>{{ componentConfig[selectedComponent.type].label }}</p>
    <input
    v-for="(value,key) in selectedComponent.props"
    :key="key"
    :value="value"
    @input="handleUpdate(key as string,($event.target as HTMLInputElement).value)"
    />
  </div>
  <p v-else>未选中组件</p>

</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../../stores/editor';
import { componentConfig } from '../../config/componentConfig';

const editorStore=useEditorStore()

const selectedComponent=computed(()=>{
  return editorStore.schema.components.find(c=>c.id===editorStore.selectedId)
})
const handleUpdate=(key:string,raw:string)=>{
  const component=selectedComponent.value
  if(!component) return
  const current=component.props[key]
  const value=typeof current==='number'?Number(raw):raw
  editorStore.updateComponentProps(component.id,{[key]:value})
}
</script>

<style scoped>
</style>