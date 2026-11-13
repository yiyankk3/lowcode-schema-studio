<template>
  <div class="all">
    <aside class="material">
      <p>物料</p>
      <div class="materialItem" v-for="item in materialList" :key="item.type">
        {{ item.label }}
      </div>
    </aside>
    <main class="canva">
      <p>从左侧拖入组件开始搭建</p>
    </main>
    <aside class="attribute">
      <p>未选中组件</p>
    </aside>
  </div>
</template>

<script setup lang="ts">
const materialList=[
  {type:'text',label:'文本'},
  {type:'button',label:'按钮'},
  {type:'picture',label:'图片'},
  {type:'card',label:'卡片'}
]
</script>

<style scoped>
.all{
  display:flex;
  height:100vh; /* 占满视口高度 */
}
.material{
  width: 240px;
  overflow: auto;
  background: #aaa;
}
.attribute{
  width: 280px;
  overflow: auto;
  border-left:1px solid #000;
}
.canva{
  flex:1;
  min-width: 0;
  overflow: auto;
  background: #999;
}
</style>