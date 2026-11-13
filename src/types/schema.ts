export type ComponentType='Text'| 'Button' | 'Picture' | 'Card'
export interface ComponentSchema{
  id:string,
  type:ComponentType,
  props:Record<string,unknown>
}
export interface PageSchema{
  version:string,
  components:ComponentSchema[]
}