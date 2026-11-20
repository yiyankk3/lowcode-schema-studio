// 组件属性
import type { ComponentSchema } from "../types/schema"

type ComponentType=ComponentSchema['type']

// 组件属性结构：标签+默认属性
interface ComponentConfigItem{
  label:string
  defaultProps:Record<string,unknown>
}

// 出厂设置表
export const componentConfig:Record<ComponentType,ComponentConfigItem>={
  Text:{
    label:'文本',
    defaultProps:{
      content:'一段文本',
      fontSize:16,
      color:'#333333',
      align:'left'
    }
  },
  Button:{
    label:'按钮',
    defaultProps:{
      text:'一个按钮',
      color:'#999999',
      radius:12,
      size:20
    }
  },
  Picture:{
    label:'图片',
    defaultProps:{
      url:'',
      width:240,
      radius:12
    }
  },
  Card:{
    label:'卡片',
    defaultProps:{
      title:'标题',
      content:'内容'
    }
  }
}

export const createComponent=(type:ComponentType):ComponentSchema=>{
  return{
    id:crypto.randomUUID(),
    type,
    props:structuredClone(componentConfig[type].defaultProps)
  }
}